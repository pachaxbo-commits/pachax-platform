import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { usePublicRouter } from '../routing/usePublicRouter'
import { BrandMark } from '../components/BrandMark'
import { OFFICIAL_WHATSAPP } from '../config/pricingConfig'

const FOOTER_LINKS = [
  { href: '#plantillas', label: 'Plantillas' },
  { href: '#planes', label: 'Planes' },
  { href: '#tutoriales', label: 'Tutoriales' },
  { href: '#extras', label: 'Servicios' },
]

export function TrustFooter() {
  const { navigate } = usePublicRouter()
  const facebookUrl = 'https://www.facebook.com/pachaxbo'
  const whatsappUrl = `https://wa.me/${OFFICIAL_WHATSAPP.phoneNumber}?text=${encodeURIComponent('Hola PACHAX, me contacto desde la web oficial.')}`

  return (
    <footer className="pachax-trust-footer">
      <div className="pachax-footer-main">
        <div className="pachax-footer-brand">
          <BrandMark size="sm" variant="dark" href="/" />
          <p>Plataforma para gestionar operaciones reales.</p>
        </div>

        <nav className="pachax-footer-navigation" aria-label="Navegación del pie de página">
          {FOOTER_LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <button type="button" onClick={() => navigate('/login')}>Iniciar sesión</button>
        </nav>

        <div className="pachax-footer-contact">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" /> WhatsApp <span>{OFFICIAL_WHATSAPP.displayNumber}</span>
          </a>
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
            Facebook <span>Pachax - Software & Digital Marketing</span>
            <ArrowUpRight className="pachax-footer-external" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="pachax-footer-legal">
        <span>© 2026 PACHAX. Todos los derechos reservados.</span>
        <nav className="flex flex-wrap justify-center gap-4 text-sm underline" aria-label="Información legal">
          <a href="/terminos.html">Términos de uso</a>
          <a href="/privacidad.html">Política de privacidad</a>
          <a href="/reembolsos.html">Cancelaciones y reembolsos</a>
        </nav>
        <span>Bolivia</span>
      </div>
    </footer>
  )
}
