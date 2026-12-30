const { HttpsError } = require('firebase-functions/v2/https')
const { id } = require('./authorization.cjs')

function check(ok, message) {
  if (!ok) throw new HttpsError('failed-precondition', message)
}
function usable(product, tenantId, branchId) {
  return product && product.active === true && product.tenantId === tenantId && product.branchId === branchId
}
function components(input) {
  if (input === undefined) return []
  check(Array.isArray(input) && input.length <= 12, 'Usa hasta 12 componentes por combinado.')
  const seen = new Set()
  return input.map(row => {
    const productId = id(row?.productId)
    check(!seen.has(productId) && Number.isSafeInteger(row.quantity) && row.quantity > 0 && row.quantity <= 1000000,
      'Cada componente debe ser único y tener una cantidad entera positiva.')
    seen.add(productId)
    return { productId, quantity: row.quantity }
  })
}

async function validateProduct(tx, root, product) {
  const { branchId, tenantId } = product
  const products = root.collection('retailProducts')
  if (product.sku) {
    const matches = await tx.get(products.where('branchId', '==', branchId).where('sku', '==', product.sku))
    check(!matches.docs.some(doc => doc.id !== product.id && doc.data().active !== false), 'Este SKU ya está en uso en la sucursal.')
  }
  const parts = components(product.components)
  if (parts.length) {
    check(product.soldBy === 'unit' && product.stockBase === 0, 'Un combinado se vende por unidad y utiliza el stock de sus componentes.')
    for (const row of parts) {
      const part = (await tx.get(products.doc(row.productId))).data()
      check(row.productId !== product.id && usable(part, tenantId, branchId) && !part.components?.length,
        'Selecciona componentes activos y simples de esta sucursal.')
    }
  }
}

// Only physical stock is debited. A direct line and a bundle can reference the same product.
async function expandStock(tx, root, products, quantities, tenantId, branchId) {
  const debits = new Map()
  for (const [productId, count] of quantities) {
    const product = products.get(productId)
    const parts = components(product.components)
    for (const row of parts.length ? parts : [{ productId, quantity: 1 }]) {
      const qty = (debits.get(row.productId) || 0) + count * row.quantity
      check(Number.isSafeInteger(qty) && qty > 0, 'Cantidad de inventario inválida.')
      debits.set(row.productId, qty)
    }
  }
  check(debits.size <= 200, 'Demasiados componentes para una sola venta.')
  const missing = [...debits.keys()].filter(key => !products.has(key))
  await Promise.all(missing.map(async key => {
    const snap = await tx.get(root.collection('retailProducts').doc(key))
    products.set(key, snap.data())
  }))
  for (const [key, quantity] of debits) {
    const p = products.get(key)
    check(usable(p, tenantId, branchId) && !p.components?.length, 'Un componente ya no está disponible en esta sucursal.')
    check(Number.isSafeInteger(p.stockBase) && p.stockBase >= quantity, 'Existencias insuficientes para ' + p.name + '.')
  }
  return debits
}

function discountLimit(member, branchId) {
  if (member.roleId === 'owner') return 10000
  const value = member.retailDiscountLimits?.[branchId]
  return Number.isInteger(value) && value >= 0 && value <= 10000 ? value : 0
}
function calculateDiscount(subtotal, discount, limit) {
  if (discount == null) return 0
  const { mode, value } = discount
  check(['amount', 'percent', 'final'].includes(mode) && Number.isSafeInteger(value) && value > 0, 'Descuento inválido.')
  check(mode !== 'percent' || value <= limit, 'El porcentaje supera tu límite.')
  const amount = mode === 'percent' ? Math.round(subtotal * value / 10000) : mode === 'final' ? subtotal - value : value
  check(amount > 0 && amount < subtotal && amount <= Math.round(subtotal * limit / 10000), 'El descuento supera tu límite o deja un importe inválido.')
  return amount
}

// Round cumulative shares, so line discounts always sum to the discount on the ticket.
function apportion(lines, subtotal, discount) {
  let gross = 0, allocated = 0
  for (const line of lines) {
    gross += line.lineTotalMinor
    const share = Number((BigInt(gross) * BigInt(discount) + BigInt(Math.floor(subtotal / 2))) / BigInt(subtotal))
    line.discountMinor = share - allocated
    line.netMinor = line.lineTotalMinor - line.discountMinor
    allocated = share
  }
}

async function changePrices({ tx, root, tenantId, branchId, operationId, commandType, uid, now, payload }) {
  const undo = commandType === 'undoPrices'
  const ref = root.collection('retailPriceBatches').doc(undo ? id(payload.batchId) : operationId)
  const batch = undo ? (await tx.get(ref)).data() : null
  if (undo) {
    const state = await tx.get(root.collection('retailOperationalState').doc(branchId))
    check(state.data()?.lastPriceBatch === ref.id, 'Solo se puede revertir el último lote de la sucursal.')
  }
  if (undo) check(batch?.tenantId === tenantId && batch.branchId === branchId && !batch.undoneAt, 'El lote no está disponible en esta sucursal.')
  const changes = undo ? batch.changes : payload.changes
  check(Array.isArray(changes) && changes.length > 0 && changes.length <= 200, 'Selecciona de 1 a 200 productos.')
  const seen = new Set()
  const rows = changes.map(row => {
    const productId = id(row?.productId)
    check(!seen.has(productId) && [row.before, row.after].every(v => Number.isSafeInteger(v) && v > 0 && v <= 9000000000)
      && row.before !== row.after, 'Los precios deben ser positivos, distintos y válidos.')
    seen.add(productId)
    return { productId, before: row.before, after: row.after }
  })
  const docs = await Promise.all(rows.map(row => tx.get(root.collection('retailProducts').doc(row.productId))))
  docs.forEach((doc, i) => {
    const p = doc.data(), row = rows[i]
    check(usable(p, tenantId, branchId) && p.priceMinor === (undo ? row.after : row.before)
      && (!undo || p.priceRevision === ref.id), 'El catálogo cambió. Actualiza antes de continuar.')
    tx.update(doc.ref, { priceMinor: undo ? row.before : row.after, priceRevision: operationId, updatedAt: now })
  })
  if (undo) tx.update(ref, { undoneAt: now, undoneBy: uid })
  else tx.create(ref, { branchId, tenantId, changes: rows, createdBy: uid, createdAt: now })
  tx.set(root.collection('retailOperationalState').doc(branchId), { lastPriceBatch: undo ? null : operationId }, { merge: true })
  return { batchId: ref.id, count: rows.length, status: undo ? 'reverted' : 'updated' }
}
module.exports = { apportion, components, validateProduct, expandStock, discountLimit, calculateDiscount, changePrices }
