import { useEffect, useState } from 'react'
import { buildReceiptHtml, printHtmlViaBrowser } from '../../adapters/printing/browserDialogPrinterAdapter'
import { resolveBusinessDocumentContext } from '../../core/documents/businessDocumentContext'
import type { BusinessIdentity, BusinessDocumentContext } from '../../core/businessIdentity'
import { canonicalReceiptToPrintJobPayload } from '../../core/receiptService'
import { thermalLogo, thermalStyle, type ThermalStyle } from '../../core/thermalLogo'

function useLogo(context: BusinessDocumentContext, paper: '58mm' | '80mm') {
  const url = context.showLogo ? context.logoUrl : undefined
  const { width, threshold, invert } = thermalStyle(context.thermal)
  const key = JSON.stringify([url, width, threshold, invert, paper])
  const [ready, setReady] = useState<{ key: string; image: Awaited<ReturnType<typeof thermalLogo>> }>()
  useEffect(() => {
    let active = true
    const timer = setTimeout(() => {
      void thermalLogo(url, paper, { width, threshold, invert }).then(image => {
        if (active) setReady({ key, image })
      })
    }, 120)
    return () => { active = false; clearTimeout(timer) }
  }, [key, url, paper, width, threshold, invert])
  return url && ready?.key === key ? ready.image : url ? undefined : null
}

export function ReceiptLogo({ context }: { context: BusinessDocumentContext }) {
  const logo = useLogo(context, '80mm')
  return logo ? <img src={logo.png} alt="Logo del negocio" className="mx-auto mb-2 max-w-full" style={{ width: logo.width / 8 + 'mm' }} /> : null
}

export function ThermalPreview({ identity, onChange, canManage, branchName, message, canPrint }: {
  identity: BusinessIdentity
  onChange: (value: ThermalStyle) => void
  canManage: boolean
  canPrint: boolean
  branchName?: string
  message?: string
}) {
  const [paper, setPaper] = useState<'58mm' | '80mm'>('80mm')
  const [stamp] = useState(() => new Date().toISOString())
  const [failed, setFailed] = useState(false)
  const style = thermalStyle(identity.thermal)
  const context = resolveBusinessDocumentContext(identity, { name: branchName || 'Sucursal de ejemplo' })
  if (message) context.receiptFooter = message
  const logo = useLogo(context, paper)
  const payload = canonicalReceiptToPrintJobPayload({
    receiptNumber: 'PRUEBA · SIN VALOR', dateIso: stamp, items: [
      { name: 'Producto de muestra', quantity: 2, unitPrice: 15, lineTotal: 30 },
      { name: 'Producto por peso', quantity: 0.5, unitLabel: 'kg', unitPrice: 20, lineTotal: 10 },
    ], subtotal: 40, total: 40, notes: 'Comprobante interno. No es una factura fiscal.', paymentMethod: 'Efectivo', cashReceived: 50, changeAmount: 10,
  }, context)
  const html = buildReceiptHtml({ ...payload, logoUrl: logo?.png, logoWidthMm: logo ? logo.width / 8 : undefined }, paper)
  return <section aria-label="Vista previa térmica" className="grid min-w-0 gap-4 rounded-xl bg-slate-100 p-3 lg:grid-cols-[minmax(0,1fr)_minmax(300px,1fr)]">
    <div className="space-y-4 p-1 text-sm text-slate-800">
      <h3 className="font-bold">Vista previa del ticket</h3>
      <div className="flex gap-2">{(['58mm','80mm'] as const).map(size =>
        <button key={size} type="button" aria-pressed={paper === size} onClick={() => setPaper(size)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold aria-pressed:bg-slate-900 aria-pressed:text-white">
          {size.slice(0, 2)} mm
        </button>)}</div>
      <p className="text-xs leading-5">El ancho de esta muestra no cambia el rollo de la impresora. Configúralo en Impresoras.</p>
      {context.logoUrl ? <>
        <label className="block">Ancho máximo del logo · {style.width} %
          <input type="range" className="block w-full" min="35" max="100" step="5" disabled={!canManage} value={style.width}
            onChange={e => onChange({ ...style, width: Number(e.target.value) })} /></label>
        <label className="block">Intensidad del negro · {style.threshold}
          <input type="range" className="block w-full" min="40" max="240" disabled={!canManage} value={style.threshold}
            onChange={e => onChange({ ...style, threshold: Number(e.target.value) })} /></label>
        <label className="block"><input type="checkbox" disabled={!canManage} checked={style.invert}
          onChange={e => onChange({ ...style, invert: e.target.checked })} /> Invertir para fondos oscuros</label>
        <button type="button" className="text-xs underline" disabled={!canManage} onClick={() => onChange(thermalStyle())}>Restablecer ajustes del logo</button>
        {logo === null && <p role="alert">El logo no se distingue o no pudo cargarse. Ajusta la intensidad, invierte los colores o cambia la imagen.</p>}
      </> : <p>{identity.showLogo ? 'Sube un logo en los datos de la empresa.' : 'El logo está oculto en el ticket.'}</p>}
      {message && <p className="text-xs">Este comercio usa un mensaje de ticket personalizado por soporte.</p>}
      {canPrint && <button type="button" disabled={logo === undefined} className="block rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white"
        onClick={async () => setFailed(!await printHtmlViaBrowser(html))}>Imprimir prueba</button>}
      {failed && <p role="alert">No se abrió el diálogo de impresión.</p>}
    </div>
    <div className="min-w-0 overflow-auto rounded-lg bg-slate-200 p-2">
      <iframe title="Ticket de muestra" sandbox="" className="mx-auto block h-[440px] bg-white shadow-sm" style={{ width: paper }} srcDoc={html} />
    </div>
  </section>
}
