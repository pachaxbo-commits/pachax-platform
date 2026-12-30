const test = require('node:test')
const assert = require('node:assert/strict')
const { executeRetailCommand } = require('../retailTenant.cjs')
const { getTemplate } = require('../generated/templates.js')
const { calculateDiscount } = require('../retailCatalog.cjs')

// Isolated transaction double. Commit only if the entire gateway request succeeds.
function fixture() {
  const root = 'tenants/store'
  const businessType = 'gelateria_weight_cafe'
  const records = new Map()
  records.set(root, { tenantId: 'store', businessType, configuration: getTemplate(businessType).defaults })
  const put = (path, value) => records.set(root + '/' + path, { tenantId: 'store', branchId: 'main', ...value })
  const read = path => records.get(root + '/' + path)
  put('branches/main', { active: true })
  for (const uid of ['owner','cashier']) put('members/' + uid, { uid, roleId: uid, branchIds: ['main'], status: 'active' })
  put('retailOperationalState/main', { activeShiftId: 'open' })
  put('retailShifts/open', { status: 'open', cashSalesMinor: 0, salesCount: 0 })
  const doc = path => ({
    path, id: path.split('/').at(-1),
    collection: name => collection(path + '/' + name),
    get: () => ({ ref: doc(path), id: path.split('/').at(-1), exists: records.has(path), data: () => records.get(path) }),
  })
  let serial = 0
  const collection = (path, matches = []) => ({
    doc: (key = 'id' + serial++) => doc(path + '/' + key),
    where: (field, op, value) => collection(path, [...matches, row => op === '==' && row[field] === value]),
    get: () => ({ docs: [...records].filter(([k,v]) => k.startsWith(path + '/') && matches.every(check => check(v))).map(([k]) => doc(k).get()) }),
  })
  const db = { doc, runTransaction: async fn => {
    const writes = []
    const value = await fn({
      get: ref => { assert.equal(writes.length, 0); return ref.get() },
      create: (ref, data) => { assert(!records.has(ref.path)); writes.push([ref.path, data]) },
      set: (ref, data, options) => writes.push([ref.path, options?.merge ? { ...records.get(ref.path), ...data } : data]),
      update: (ref, data, value) => writes.push([ref.path, { ...records.get(ref.path), ...(value !== undefined
        ? { retailDiscountLimits: { main: value } } : data) }]),
    })
    writes.forEach(([key,row]) => records.set(key,row))
    return value
  } }
  const call = (commandType, payload, uid='owner', operationId='cmd'+serial++, branchId='main') =>
    executeRetailCommand(db, { auth: { uid }, data: { action: 'retailCommand', tenantId: 'store', operationId, commandType, branchId, payload } })
  return { put, read, call }
}

test('Dos variantes, combinado más venta directa y reintento sin descontar dos veces', async () => {
  const { put, read, call } = fixture()
  const product = { name:'Polo', size:'M', color:'Azul', sku:'0001', category:'Ropa', soldBy:'unit', priceMinor:1000 }
  const a = (await call('saveProduct', product)).productId
  await assert.rejects(call('saveProduct', product), /SKU/)
  const b = (await call('saveProduct', { ...product, size:'L', sku:'0002' })).productId
  const bundle = (await call('saveProduct', { ...product, name:'Pack', sku:'0003', priceMinor:2400,
    components: [{ productId:a, quantity:2 }, { productId:b, quantity:1 }] })).productId
  for (const productId of [a,b]) await call('adjustStock', { productId, delta:3, reason:'Entrada' })
  await assert.rejects(call('adjustStock', { productId:bundle, delta:3, reason:'Entrada' }), /componentes/)
  const sale = { method:'cash', cashReceivedMinor:3500, items:[{productId:a,quantity:1},{productId:bundle,quantity:1}], discount:{mode:'percent',value:1000} }
  await assert.rejects(call('recordSale',sale,'cashier'),/límite/)
  await call('setDiscountLimit',{memberId:'cashier',limitBps:1000})
  const result = await call('recordSale',sale,'cashier','sale1')
  assert.equal(result.totalMinor,3060)
  assert.equal(result.changeMinor,440)
  assert.deepEqual(await call('recordSale',sale,'cashier','sale1'), result)
  assert.equal(read('retailProducts/'+a).stockBase,0)
  assert.equal(read('retailProducts/'+b).stockBase,2)
  assert.equal(read('retailSales/'+result.saleId).lines[0].name,'Polo · M · Azul')
  assert.equal(read('retailShifts/open').cashSalesMinor,3060)
  await assert.rejects(call('recordSale',sale),/insuficientes/)
  assert.equal(read('retailProducts/'+b).stockBase,2)
  put('retailProducts/'+b, { branchId:'other',active:true,stockBase:2 })
  await assert.rejects(call('recordSale',{method:'cash',items:[{productId:b,quantity:1}]}),/sucursal/)
  await assert.rejects(call('recordSale',sale,'cashier','sale2','other'),/sucursal/)
})

test('Cambios masivos, reversión y protección de precios editados posteriormente', async () => {
  const { call,read,put } = fixture()
  const a = 'retailProducts/a'
  put(a,{active:true,priceMinor:1000})
  const changes = [{productId:'a',before:1000,after:1500}]
  await assert.rejects(call('changePrices',{changes},'cashier'))
  await assert.rejects(call('changePrices',{changes:[...changes,{productId:'missing',before:10,after:20}]}))
  assert.equal(read(a).priceMinor,1000)
  const first = await call('changePrices',{changes})
  await call('undoPrices',{batchId:first.batchId})
  assert.equal(read(a).priceMinor,1000)
  const next = await call('changePrices',{changes})
  put(a,{active:true,priceMinor:1700})
  await assert.rejects(call('undoPrices',{batchId:next.batchId}),/catálogo/)
  assert.equal(read(a).priceMinor,1700)
})

test('Los tres tipos de descuento aplican el mismo tope', () => {
  for (const [mode,value] of [['amount',200],['percent',1000],['final',1800]]) {
    assert.equal(calculateDiscount(2000,{mode,value},1000),200)
    assert.throws(() => calculateDiscount(2000,{mode,value},500))
  }
})

test('El informe por producto concilia incluso cuando el descuento no se divide en centavos exactos', () => {
  const { apportion } = require('../retailCatalog.cjs')
  const lines = [101,101,101].map(lineTotalMinor => ({lineTotalMinor}))
  apportion(lines,303,10)
  assert.equal(lines.reduce((sum,line) => sum + line.netMinor,0),293)
  assert.deepEqual(lines.map(line => line.discountMinor),[3,4,3])
})
