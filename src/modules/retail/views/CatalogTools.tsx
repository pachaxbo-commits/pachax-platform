import { useState } from 'react'
import type { RetailTenantProduct as Product } from '../data/retailRepository'

const field = 'mt-1 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm'
const button = 'rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40'
const money = (minor: number) => 'Bs ' + (minor / 100).toFixed(2)
type Action = (key: string, command: 'changePrices' | 'undoPrices' | 'setDiscountLimit', data: Record<string, unknown>) => Promise<unknown>

export function PriceBatch({ products, batch, command, busy }: {
  products: Product[]; batch?: string | null; command: Action; busy: boolean
}) {
  const [scope, setScope] = useState('selected')
  const [category, setCategory] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [mode, setMode] = useState('percent')
  const [value, setValue] = useState('')
  const amount = Number(value)
  const rows = products.filter(p => scope === 'all' || (scope === 'category' ? p.category === category : selected.includes(p.id)))
    .map(p => ({ productId: p.id, name: p.name, before: p.priceMinor, after: mode === 'percent'
      ? Math.round(p.priceMinor * (10000 + Math.round(amount * 100)) / 10000)
      : (mode === 'set' ? 0 : p.priceMinor) + Math.round(amount * 100) }))
    .filter(row => row.before !== row.after)
  const valid = /^-?\d+(\.\d{1,2})?$/.test(value) && rows.length > 0 && rows.every(row => row.after > 0 && row.after <= 9000000000)
  return <details className="rounded-xl border bg-white p-4 text-sm">
    <summary className="cursor-pointer font-semibold">Actualizar precios en grupo</summary>
    <div className="mt-3 grid gap-3 sm:grid-cols-3">
      <label>Aplicar a<select className={field} value={scope} onChange={e => setScope(e.target.value)}>
        <option value="selected">Selección</option><option value="category">Categoría</option><option value="all">Todo el catálogo</option>
      </select></label>
      <label>Tipo de cambio<select className={field} value={mode} onChange={e => { setMode(e.target.value); setValue('') }}>
        <option value="percent">Ajustar %</option><option value="amount">Sumar o restar Bs</option><option value="set">Fijar precio en Bs</option>
      </select></label>
      <label>Valor<input className={field} type="number" step="0.01" value={value} placeholder={mode === 'set' ? 'Ej. 45' : 'Ej. 10 o -5'} onChange={e => setValue(e.target.value)} /></label>
    </div>
    {scope === 'category' && <select className={field} aria-label="Categoría de precios" value={category} onChange={e => setCategory(e.target.value)}>
      <option value="">Elige una categoría</option>{[...new Set(products.map(p => p.category))].sort().map(c => <option key={c}>{c}</option>)}
    </select>}
    {scope === 'selected' && <div className="my-3 grid max-h-40 gap-2 overflow-auto sm:grid-cols-2">{products.map(p =>
      <label key={p.id}><input type="checkbox" checked={selected.includes(p.id)} onChange={e => setSelected(e.target.checked ? [...selected,p.id] : selected.filter(i => i !== p.id))} /> {p.name} · {p.sku}</label>)}</div>}
    {value && <div className="my-3 max-h-48 overflow-auto bg-slate-50 p-2">{rows.map(r => <div className="flex justify-between gap-2" key={r.productId}>
      <span>{r.name}</span><span className="whitespace-nowrap">{money(r.before)} → {money(r.after)}</span></div>)}</div>}
    <div className="mt-3 flex flex-wrap gap-4">
      <button type="button" className={button} disabled={!valid || busy} onClick={async () => {
        if (confirm('¿Actualizar ' + rows.length + ' precios de esta sucursal?') && await command('batch', 'changePrices', {
          changes: rows.map(({ productId,before,after }) => ({ productId,before,after })),
        })) setValue('')
      }}>Actualizar {rows.length} precios</button>
      {batch && <button type="button" disabled={busy} onClick={() => {
        if (confirm('¿Restaurar los precios del último lote de esta sucursal?')) void command('undo', 'undoPrices', { batchId: batch })
      }}>Deshacer último lote</button>}
    </div>
  </details>
}

export function DiscountLimit({ memberId, limit, busy, command }: { memberId: string; limit: number; busy: boolean; command: Action }) {
  const [value, setValue] = useState(String(limit / 100))
  return <div className="flex items-end gap-2 text-xs">
    <label>Descuento máximo (%)<input className={field} type="number" min="0" max="100" step="0.01" value={value} onChange={e => setValue(e.target.value)} /></label>
    <button type="button" className={button} disabled={busy || !value || Number(value) < 0 || Number(value) > 100 || Math.round(Number(value) * 100) === limit}
      onClick={() => void command('limit-' + memberId, 'setDiscountLimit', { memberId, limitBps: Math.round(Number(value) * 100) })}>Guardar límite</button>
  </div>
}

export function ProductEditor({ products, initial, variant, busy, submit, cancel }: {
  products: Product[]; initial?: Product; variant: boolean; busy: boolean
  submit: (data: Record<string, unknown>) => Promise<unknown>; cancel: () => void
}) {
  const [kind, setKind] = useState(initial?.components?.length ? 'bundle' : initial?.soldBy || 'unit')
  const [parts, setParts] = useState(initial?.components?.length ? initial.components : [{ productId: '', quantity: 1 }])
  const edit = !!initial && !variant
  const simple = products.filter(p => !p.components?.length && p.id !== initial?.id)
  const [error, setError] = useState('')
  return <form id="product-editor" className="space-y-3 rounded-2xl border bg-white p-4 text-sm sm:p-5" onSubmit={async e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const price = String(data.price)
    if (!/^\d+([.,]\d{1,2})?$/.test(price)) return setError('Ingresa un precio con hasta dos decimales.')
    const priceMinor = Math.round(Number(price.replace(',', '.')) * 100)
    if (priceMinor <= 0) return setError('El precio debe ser mayor a cero.')
    setError('')
    if (await submit({ name: data.name, category: data.category, sku: String(data.sku).trim() || String(crypto.getRandomValues(new Uint32Array(1))[0]).padStart(10,'0'), size: data.size, color: data.color,
      priceMinor, soldBy: kind === 'weight' ? 'weight' : 'unit', components: kind === 'bundle' ? parts : [],
      labelProfile: Number(data.labelProfile), ...(edit ? { productId: initial.id } : {}) })) cancel()
  }}>
    <h2 className="text-lg font-bold">{variant ? 'Nueva variante' : edit ? 'Editar producto' : 'Registrar producto'}</h2>
    <label className="block">Nombre<input className={field} name="name" required maxLength={100} defaultValue={initial?.baseName || initial?.name} /></label>
    <label className="block">Categoría<input className={field} name="category" required maxLength={60} defaultValue={initial?.category} list="catalog-categories" /></label>
    <datalist id="catalog-categories">{[...new Set(products.map(p => p.category))].map(c => <option key={c}>{c}</option>)}</datalist>
    <div className="grid grid-cols-2 gap-2">
      <label>Talla<input className={field} name="size" maxLength={18} defaultValue={variant ? '' : initial?.size} placeholder="Opcional" /></label>
      <label>Color<input className={field} name="color" maxLength={30} defaultValue={variant ? '' : initial?.color} placeholder="Opcional" /></label>
    </div>
    <label className="block">SKU o código de barras<input className={field} name="sku" placeholder="Automático si lo dejas vacío" maxLength={48} defaultValue={variant ? '' : initial?.sku} /></label>
    <label className="block">Etiqueta habitual<select className={field} name="labelProfile" defaultValue={initial?.labelProfile ?? 0}>
      <option value="0">30 × 20 mm · 2 columnas</option><option value="1">30 × 20 mm · 1 columna</option><option value="2">70 × 40 mm · 1 columna</option>
    </select></label>
    <label className="block">Modalidad<select className={field} disabled={edit} value={kind} onChange={e => setKind(e.target.value)}>
      <option value="unit">Por unidad</option><option value="weight">Por peso</option><option value="bundle">Combinado</option>
    </select></label>
    {kind === 'bundle' && <div className="space-y-2 rounded-xl bg-slate-50 p-3">
      <p>Se descuenta del stock de cada componente. Indica unidades o gramos por combinado.</p>
      {parts.map((part, index) => <div className="flex items-center gap-1" key={index}>
        <select className={field} aria-label="Componente" value={part.productId} required onChange={e => setParts(parts.map((p,i) => i === index ? { ...p, productId: e.target.value } : p))}>
          <option value="">Producto</option>{simple.map(p => <option key={p.id} disabled={parts.some((item,k) => k !== index && item.productId === p.id)} value={p.id}>{p.name} · {p.stockUnit === 'g' ? 'g' : 'ud'}</option>)}
        </select>
        <input className="mt-1 w-20 rounded-lg border bg-white p-2" aria-label="Cantidad" type="number" min={1} max={1000000} required value={part.quantity || ''} onChange={e => setParts(parts.map((p,i) => i === index ? { ...p, quantity: Number(e.target.value) } : p))} />
        {parts.length > 1 && <button type="button" aria-label="Quitar componente" onClick={() => setParts(parts.filter((_,i) => i !== index))}>×</button>}
      </div>)}
      <button type="button" disabled={parts.length >= 12 || parts.length >= simple.length} onClick={() => setParts([...parts,{ productId: '',quantity: 1 }])}>+ Añadir componente</button>
    </div>}
    <label className="block">Precio en Bs{kind === 'weight' ? ' por kg' : ''}<input className={field} name="price" inputMode="decimal" defaultValue={initial ? (initial.priceMinor / 100).toFixed(2) : ''} required /></label>
    {error && <p role="alert">{error}</p>}
    <button className={button + ' w-full'} disabled={busy}>Guardar producto</button>
    {initial && <button type="button" onClick={cancel}>Cancelar</button>}
  </form>
}
