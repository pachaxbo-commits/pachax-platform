import { useState } from 'react'
import { gateway } from '../../services/gateway'
import type { Tenant } from '../../core/platform'

export function RetailPayment({ tenant, until }: { tenant: Tenant; until: number }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [openedAt] = useState(() => Date.now())
  const billing = tenant.retailBilling
  if (!billing) return null
  const pay = async () => {
    setBusy(true)
    setError('')
    try {
      const { url } = await gateway<{ url: string }>('retailPayment', { tenantId: tenant.tenantId })
      const checkout = new URL(url)
      if (checkout.protocol !== 'https:' || !/(^|\.)polar\.sh$/.test(checkout.hostname)) throw new Error()
      window.location.assign(checkout.href)
    } catch {
      setError('No se pudo abrir Polar. Revisa tu correo verificado o contacta a PACHAX antes de volver a pagar.')
      setBusy(false)
    }
  }
  return <aside className="mx-auto my-3 flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm">
    <div>
      {billing.environment === 'sandbox' && <strong>Simulación de pago · </strong>}
      {until > openedAt ? <>{billing.phase === 'paid' ? 'Acceso pagado' : 'Prueba gratuita'} hasta {new Date(until).toLocaleString('es-BO')}.</> : 'El acceso ha vencido.'}
      <p className="text-xs text-slate-600">{billing.phase === 'paid' ? 'Gestiona la renovación o cancela desde el portal.' : 'El pago mensual empieza al confirmar la compra en Polar. Verás el importe antes de pagar.'}</p>
      <a className="underline" href="/terminos.html">Términos</a> · <a className="underline" href="/privacidad.html">Privacidad</a> · <a className="underline" href="/reembolsos.html">Reembolsos</a>
    </div>
    <button type="button" disabled={busy} onClick={pay} className="rounded-lg bg-slate-900 px-4 py-2 text-white">
      {busy ? 'Abriendo…' : billing.phase === 'paid' ? 'Gestionar suscripción' : 'Ver precio y suscribirme'}
    </button>
    {error && <p role="alert">{error}</p>}
  </aside>
}
