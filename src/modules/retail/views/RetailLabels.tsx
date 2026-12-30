import { useEffect, useRef, useState } from 'react'
import JsBarcode from 'jsbarcode'
import type { RetailTenantProduct } from '../data/retailRepository'

const formats = [
  { width: 30, height: 20, columns: 2, paper: 65 },
  { width: 30, height: 20, columns: 1, paper: 30 },
  { width: 70, height: 40, columns: 1, paper: 70 },
]

function readPosition(key: string) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}')
    if ([value.x, value.y].every(n => Number.isInteger(n) && Math.abs(n) <= 10)) return { x: Number(value.x), y: Number(value.y) }
  } catch { /* Local storage unavailable */ }
  return { x: 0, y: 0 }
}

export function RetailLabels({ product, company, duplicate, onClose, scope }: {
  scope: string
  product: RetailTenantProduct; company: string; duplicate: boolean; onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [profile, setProfile] = useState(product.labelProfile ?? 0)
  const [variant, setVariant] = useState(true)
  const key = 'pachax:labels:' + scope + ':' + profile
  const [position, setPosition] = useState(() => readPosition(key))
  const [localOnly, setLocalOnly] = useState(false)
  const updatePosition = (next: typeof position) => {
    setPosition(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { setLocalOnly(true) }
  }
  const detail = [product.size, product.color].filter(Boolean).join(' · ')
  const [price, setPrice] = useState(true)
  const [copies, setCopies] = useState('1')
  const [blocked, setBlocked] = useState(false)
  useEffect(() => { dialog.current?.showModal() }, [])
  const { width, height, columns, paper } = formats[profile]
  const small = width === 30
  const count = Number(copies)
  const data: { encodings?: { data: string }[] } = {}
  if (product.sku && /^[\x21-\x7e]+$/.test(product.sku)) JsBarcode(data, product.sku, { format: 'CODE128' })
  const bars = data.encodings?.map(e => e.data).join('') || ''
  const modules = bars.length + 20
  const reason = !bars ? 'Se necesita un SKU sin espacios, con caracteres ASCII imprimibles.'
    : duplicate ? 'SKU duplicado. Asigna un código único antes de imprimir.'
    : modules * 0.25 > width - 2 ? 'El código no cabe. Usa una etiqueta más grande o un SKU más corto.' : ''
  function print() {
    if (!preview.current || reason || !Number.isInteger(count) || count < 1 || count > 200) return
    const popup = window.open('', '_blank')
    if (!popup) { setBlocked(true); return }
    popup.opener = null
    const doc = popup.document
    doc.title = 'Etiquetas ' + product.sku
    const style = doc.createElement('style')
    style.textContent = `@page{size:${paper}mm ${height}mm;margin:0} body{margin:0}
      section{display:flex;gap:3mm;padding-left:${columns === 2 ? 1 : 0}mm;break-inside:avoid}
      section+section{break-before:page}`
    doc.head.append(style)
    for (let i = 0; i < count; i += columns) {
      const row = doc.createElement('section')
      for (let j = 0; j < Math.min(columns, count - i); j++) row.append(preview.current.cloneNode(true))
      doc.body.append(row)
    }
    popup.onafterprint = () => popup.close()
    popup.focus()
    popup.print()
  }
  return <dialog ref={dialog} onCancel={onClose} className="m-auto w-[min(94vw,420px)] rounded-2xl bg-white p-5 text-slate-900 backdrop:bg-slate-950/50">
    <form className="space-y-4 text-sm" onSubmit={e => { e.preventDefault(); print() }}>
      <h2 className="text-lg font-bold">Etiquetas de producto</h2>
      <label className="block">Formato<select className="mt-1 block w-full rounded-lg border p-2" value={profile} onChange={e => {
          setProfile(Number(e.target.value))
          setPosition(readPosition('pachax:labels:' + scope + ':' + e.target.value))
        }}>
        {formats.map((f, i) => <option key={i} value={i}>{f.width} × {f.height} mm · {f.columns === 2 ? '2 columnas, rollo de 65 mm' : '1 columna'}</option>)}
      </select></label>
      <label>Cantidad <input type="number" className="w-20 rounded-lg border p-2" min={1} max={200} required value={copies} onChange={e => setCopies(e.target.value)} /></label>
      <label className="ml-4"><input type="checkbox" checked={price} onChange={e => setPrice(e.target.checked)} /> Precio</label>
      {detail && <label className="ml-4"><input type="checkbox" checked={variant} onChange={e => setVariant(e.target.checked)} /> Talla y color</label>}
      <details className="rounded-lg bg-slate-50 p-3 text-xs">
        <summary className="cursor-pointer font-semibold">Calibrar posición · {position.x / 10} mm / {position.y / 10} mm</summary>
        {(['x','y'] as const).map(axis => <label key={axis} className="mt-3 block">
          {axis === 'x' ? 'Izquierda / derecha' : 'Arriba / abajo'} · {position[axis] / 10} mm
          <input className="block w-full" type="range" min={-10} max={10} step={1} value={position[axis]}
            onChange={e => updatePosition({ ...position, [axis]: Number(e.target.value) })} />
        </label>)}
        <button type="button" className="underline" onClick={() => updatePosition({ x: 0, y: 0 })}>Centrar</button>
        <p>{localOnly ? 'Solo se aplicará en este diálogo.' : 'Se guarda por negocio, sucursal, usuario y formato en este navegador.'}</p>
      </details>
      {reason ? <p role="alert">{reason}</p> : <div className="grid place-items-center overflow-auto rounded-xl bg-slate-100 py-5">
        <div ref={preview} style={{ width: width+'mm', height: height+'mm', boxSizing: 'border-box', padding: `${1 + position.y / 10}mm ${1 - position.x / 10}mm ${1 - position.y / 10}mm ${1 + position.x / 10}mm`, textAlign: 'center', background: 'white', color: 'black', font: small ? 'bold 2mm/2.2mm Arial' : 'bold 3.5mm/4.5mm Arial', display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden' }}>
          {[company, product.baseName || product.name, ...(variant && detail ? [detail] : []), ...(price ? ['Bs ' + (product.priceMinor / 100).toFixed(2) + (product.soldBy === 'weight' ? ' / kg' : '')] : [])].map((line, i) =>
            <div key={i} style={{ flexShrink: 0, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{line}</div>)}
          <svg viewBox={`0 0 ${modules} 1`} preserveAspectRatio="none" style={{ width: '100%', height: small ? '6.7mm' : '15mm', display: 'block' }} aria-label="Código 128">
            <path d={Array.from(bars.matchAll(/1+/g), m => `M${m.index + 10} 0h${m[0].length}v1H${m.index + 10}Z`).join('')} />
          </svg>
          <div>{product.sku}</div>
        </div>
      </div>}
      <p>Imprime al 100 %, sin márgenes ni encabezados. Verifica la primera etiqueta con el lector.</p>
      {blocked && <p role="alert">Permite las ventanas emergentes para imprimir.</p>}
      <div className="flex justify-between"><button type="button" onClick={onClose}>Cerrar</button>
        <button disabled={!!reason} className="rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-40">Imprimir / PDF</button></div>
    </form>
  </dialog>
}
