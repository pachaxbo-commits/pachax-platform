import { useState } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  Utensils,
  Truck,
  Store,
  Music2,
  Check,
} from 'lucide-react'
import { BrandMark } from '../components/BrandMark'
import { usePublicRouter } from '../routing/usePublicRouter'
import '../publicExperience.css'
import type { BusinessType } from '../../core/platform'
import { getPublicTemplate, PUBLIC_TEMPLATES, isTemplateProvisioningAvailable, PUBLIC_TENANT_SELF_SERVICE_CREATION_ENABLED } from '../../core/publicTemplates'
import { sendEmailVerification, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { getFirebaseContext } from '../../lib/firebase'
import { gateway } from '../../services/gateway'
import { DISTRIBUTION_PROFILES } from '../../modules/distribution/domain/catalog'
import type { DistributionIndustryProfile } from '../../modules/distribution/types'
import { BRAND_PALETTES, type BrandPalette } from '../../core/brandPalettes'
import { onboardingErrorMessage } from '../../core/onboardingErrorMessage'
import { readableForeground } from '../../lib/tenantTheme'

const REGISTER_PRESENTATION = {
  restaurant: { icon: Utensils, badgeColor: 'text-amber-700 bg-amber-50 border-amber-200' },
  hamburger: { icon: Utensils, badgeColor: 'text-orange-700 bg-orange-50 border-orange-200' },
  distribution: { icon: Truck, badgeColor: 'text-blue-700 bg-blue-50 border-blue-200' },
  retail: { icon: Store, badgeColor: 'text-teal-700 bg-teal-50 border-teal-200' },
  nightclub: { icon: Music2, badgeColor: 'text-purple-700 bg-purple-50 border-purple-200' },
} as const

const trial = import.meta.env.VITE_RETAIL_TRIAL_ENABLED === 'true'
const REGISTER_TEMPLATES = PUBLIC_TEMPLATES.filter(t => !trial || t.id === 'retail').map(template => ({
  id: template.businessType,
  name: template.title,
  desc: template.shortDescription,
  status: template.status,
  ...REGISTER_PRESENTATION[template.id],
}))

export function PublicRegisterView() {
  const { navigate, templateParam } = usePublicRouter()

  // Pasos: 1 = Cuenta, 2 = Empresa, 3 = Plantilla, 4 = Personalización, 5 = Confirmación
  const [currentStep, setCurrentStep] = useState<number>(1)

  // Datos del formulario
  const [agreement, setAgreement] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [companyName, setCompanyName] = useState('')

  // Plantilla preseleccionada desde query param
  const [selectedTemplate, setSelectedTemplate] = useState<BusinessType | ''>(() => {
    if (trial) return 'gelateria_weight_cafe'
    if (!templateParam) return 'route_distribution'
    const match = PUBLIC_TEMPLATES.find(template => template.id === templateParam || template.businessType === templateParam)
    if (match && isTemplateProvisioningAvailable(match.businessType)) return match.businessType
    return '' // No hacer fallback silencioso a otra plantilla si el query param solicitó una no disponible
  })
  const [industryProfile, setIndustryProfile] = useState<DistributionIndustryProfile>('mixed')

  // Paleta de personalización
  const [selectedPalette, setSelectedPalette] = useState<BrandPalette>(BRAND_PALETTES[0])
  const [submitting, setSubmitting] = useState(false)
  const [registerError, setRegisterError] = useState<string | null>(null)
  const [onboardingRetryNeeded, setOnboardingRetryNeeded] = useState(false)
  const [requestId] = useState(() => `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`)

  const handleCompleteRegistration = async () => {
    if (submitting || (trial && !agreement)) return
    if (!trial && !PUBLIC_TENANT_SELF_SERVICE_CREATION_ENABLED) {
      setRegisterError('La creación autónoma de empresas está pausada. Contacta a PACHAX para coordinar una implementación asistida.')
      return
    }
    if (!selectedTemplate || !isTemplateProvisioningAvailable(selectedTemplate)) {
      setRegisterError('Por favor selecciona una plantilla disponible para creación de empresas.')
      return
    }
    setRegisterError(null)
    setSubmitting(true)
    try {
      const ctx = await getFirebaseContext()
      if (!ctx) throw new Error('No se pudo conectar con los servicios de autenticación.')

      const normalizedEmail = email.trim().toLowerCase()
      let user = ctx.auth.currentUser

      // 1. Si no existe currentUser o es de otro correo, crear o conectar la cuenta Firebase Auth
      if (!user || user.email?.toLowerCase() !== normalizedEmail) {
        try {
          const userCredential = await createUserWithEmailAndPassword(ctx.auth, normalizedEmail, password)
          user = userCredential.user
          if (fullName.trim() && user) {
            await updateProfile(user, { displayName: fullName.trim() })
          }
        } catch (authErr: unknown) {
          const errorObj = authErr as { code?: string; message?: string }
          if (errorObj?.code === 'auth/email-already-in-use') {
            try {
              const userCredential = await signInWithEmailAndPassword(ctx.auth, normalizedEmail, password)
              user = userCredential.user
            } catch {
              throw authErr
            }
          } else {
            throw authErr
          }
        }
      } else {
        if (fullName.trim() && user.displayName !== fullName.trim()) {
          await updateProfile(user, { displayName: fullName.trim() }).catch(() => {})
        }
      }

      if (trial) {
        await user.reload()
        if (!user.emailVerified) {
          if (sentTo !== normalizedEmail) {
            await sendEmailVerification(user)
            setSentTo(normalizedEmail)
          }
          setRegisterError('Revisa tu correo, abre el enlace de verificación y vuelve aquí para activar tu prueba.')
          setSubmitting(false)
          return
        }
        await user.getIdToken(true)
      }
      try {
        await gateway('tenantGateway', {
          action: trial ? 'startRetailTrial' : 'completeOnboarding',
          ...(trial ? { agreement: '2026-12-29.v1' } : {}),
          requestId,
          companyName: companyName.trim(),
          businessType: selectedTemplate,
          ...(selectedTemplate === 'route_distribution' ? { industryProfile } : {}),
          branding: {
            primary: selectedPalette.primary,
            accent: selectedPalette.accent,
          },
        })
      } catch (onboardingErr: unknown) {
        setOnboardingRetryNeeded(true)
        throw new Error(`Tu cuenta fue creada, pero no pudimos activar la empresa. ${onboardingErrorMessage(onboardingErr)}`, { cause: onboardingErr })
      }

      // 3. Redirigir a la aplicación principal
      window.location.href = '/platform'
    } catch (err: unknown) {
      setSubmitting(false)
      const errorObj = err as { code?: string; message?: string }
      if (errorObj?.code === 'auth/email-already-in-use') {
        setRegisterError('Este correo electrónico ya está registrado. Inicia sesión con tu cuenta.')
      } else if (errorObj?.code === 'auth/weak-password') {
        setRegisterError('La contraseña debe tener al menos 8 caracteres.')
      } else if (errorObj?.code === 'auth/invalid-email') {
        setRegisterError('El correo electrónico no es válido.')
      } else {
        setRegisterError(errorObj?.message || 'Error al crear la empresa. Intenta nuevamente.')
      }
    }
  }

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep === 3 && (!selectedTemplate || !isTemplateProvisioningAvailable(selectedTemplate))) {
      setRegisterError('Por favor selecciona una plantilla disponible para creación de empresas.')
      return
    }
    setRegisterError(null)
    if (currentStep < 5) {
      setCurrentStep((prev) => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  if (!trial && !PUBLIC_TENANT_SELF_SERVICE_CREATION_ENABLED) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-16 font-sans text-slate-900">
        <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <BrandMark size="md" href="/" onClick={(event) => { event.preventDefault(); navigate('/') }} />
          <h1 className="mt-8 text-2xl font-semibold">Implementación asistida</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            La creación autónoma de empresas está temporalmente pausada. Puedes coordinar una implementación con el equipo de PACHAX.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white" href="mailto:pachax.bo@gmail.com">Contactar a PACHAX</a>
            <button className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700" onClick={() => navigate('/login')} type="button">Ya tengo cuenta</button>
          </div>
          <button className="mt-5 text-sm text-slate-500 underline" onClick={() => navigate('/')} type="button">Volver al inicio</button>
        </section>
      </main>
    )
  }

  return (
    <main className="register-public min-h-screen w-full bg-slate-50 flex flex-col justify-between selection:bg-slate-900 selection:text-white font-sans">
      {/* Barra superior */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <button
          onClick={handlePrev}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition cursor-pointer p-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{currentStep === 1 ? 'Volver al inicio' : 'Paso anterior'}</span>
        </button>

        <BrandMark
          size="sm"
          href="/"
          onClick={(e) => {
            e.preventDefault()
            navigate('/')
          }}
        />

        <button
          onClick={() => navigate('/login')}
          className="text-xs font-semibold text-slate-700 hover:text-slate-950 transition cursor-pointer"
        >
          Ya tengo cuenta
        </button>
      </div>

      {/* Contenido principal del Onboarding */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-10 ring-1 ring-slate-900/5">
          {/* Indicador de pasos visual */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
              <span className={currentStep >= 1 ? 'text-slate-900' : ''}>1. Cuenta</span>
              <span className={currentStep >= 2 ? 'text-slate-900' : ''}>2. Empresa</span>
              <span className={currentStep >= 3 ? 'text-slate-900' : ''}>3. Plantilla</span>
              <span className={currentStep >= 4 ? 'text-slate-900' : ''}>4. Marca</span>
              <span className={currentStep === 5 ? 'text-slate-900' : ''}>5. Resumen</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-900 transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* PASO 1: CUENTA */}
          {currentStep === 1 && (
            <form onSubmit={handleNext} className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  Paso 1 de 5
                </span>
                <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight mt-2">
                  Crea tu cuenta de administrador
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Esta será la cuenta propietaria y administradora inicial de la empresa en PACHAX.
                </p>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Martín Soliz"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 sm:py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-slate-900 focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Correo electrónico laboral *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="nombre@miempresa.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 sm:py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-slate-900 focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Contraseña *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    placeholder="Mínimo 8 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 sm:py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-slate-900 focus:bg-white transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!fullName.trim() || !email.trim() || password.length < 8}
                className="w-full py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 rounded-xl transition shadow-xs cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <span>Continuar a datos de empresa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* PASO 2: EMPRESA */}
          {currentStep === 2 && (
            <form onSubmit={handleNext} className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  Paso 2 de 5
                </span>
                <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight mt-2">
                  Datos de tu empresa
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tu empresa contará con su propio espacio aislado y catálogo independiente.
                </p>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Nombre comercial de la empresa *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Distribuidora Santa Cruz o Bistró 10"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 sm:py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-slate-900 focus:bg-white transition"
                  />
                  <p className="text-[11px] text-slate-400 mt-1.5">
                    El backend creará automáticamente tu sucursal principal.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={!companyName.trim()}
                className="w-full py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 rounded-xl transition shadow-xs cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <span>Continuar a selección de plantilla</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* PASO 3: PLANTILLA */}
          {currentStep === 3 && (
            <form onSubmit={handleNext} className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  Paso 3 de 5
                </span>
                <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight mt-2">
                  Selecciona la plantilla inicial
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Determina los módulos de inicio. Siempre podrás habilitar módulos adicionales.
                </p>
              </div>

              {(() => {
                const requestedMatch = templateParam ? PUBLIC_TEMPLATES.find(t => t.id === templateParam || t.businessType === templateParam) : null
                if (requestedMatch && !isTemplateProvisioningAvailable(requestedMatch.businessType)) {
                  return (
                    <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs flex items-start gap-2.5">
                      <span className="font-bold shrink-0 text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">Aviso</span>
                      <p className="leading-relaxed">
                        La plantilla <strong>{requestedMatch.title}</strong> se encuentra actualmente en desarrollo y no está disponible para creación de empresas. Por favor selecciona una plantilla disponible a continuación.
                      </p>
                    </div>
                  )
                }
                return null
              })()}

              <div className="space-y-3">
                {REGISTER_TEMPLATES.map((item) => {
                  const Icon = item.icon
                  const isSelected = selectedTemplate === item.id
                  const isAvailable = isTemplateProvisioningAvailable(item.id)
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (isAvailable) setSelectedTemplate(item.id)
                      }}
                      className={`p-4 rounded-2xl border transition flex items-start gap-4 ${
                        isSelected
                          ? 'border-slate-950 bg-slate-900/5 shadow-xs ring-1 ring-slate-950 cursor-pointer'
                          : isAvailable
                          ? 'border-slate-200 hover:border-slate-300 bg-white cursor-pointer'
                          : 'border-slate-200 bg-slate-50 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${item.badgeColor}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                            {!isAvailable && (
                              <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">
                                Próximamente
                              </span>
                            )}
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-slate-950" />}
                        </div>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <button
                type="submit"
                disabled={!selectedTemplate || !isTemplateProvisioningAvailable(selectedTemplate)}
                className="w-full py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl transition shadow-xs cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <span>Continuar a personalización visual</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* PASO 4: PERSONALIZACIÓN */}
          {currentStep === 4 && (
            <form onSubmit={handleNext} className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  Paso 4 de 5
                </span>
                <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight mt-2">
                  Identidad visual de tu empresa
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Elige los colores con los que tu equipo identificará su sistema diario.
                </p>
              </div>

              {/* Previsualización en vivo */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <div
                  className="px-4 py-3 text-white flex items-center justify-between transition-colors duration-200"
                  style={{ backgroundColor: selectedPalette.primary, color: readableForeground(selectedPalette.primary) }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center font-bold text-xs">
                      {companyName ? companyName[0].toUpperCase() : 'E'}
                    </div>
                    <span className="text-xs font-bold tracking-tight">
                      {companyName || 'Tu Empresa'}
                    </span>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: selectedPalette.accent, color: readableForeground(selectedPalette.accent) }}
                  >
                    Activo
                  </span>
                </div>
                <div className="p-3 bg-slate-50 text-xs text-slate-500 flex justify-between">
                  <span>Sucursal principal</span>
                  <span>Plantilla: {getPublicTemplate(selectedTemplate).title}</span>
                </div>
              </div>

              {/* Perfil de rubro para empresas de Distribución */}
              {selectedTemplate === 'route_distribution' && (
                <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                  <label htmlFor="public-distribution-industry-profile" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    ¿Qué tipo de productos distribuye tu empresa?
                  </label>
                  <select
                    id="public-distribution-industry-profile"
                    value={industryProfile}
                    onChange={event => setIndustryProfile(event.target.value as DistributionIndustryProfile)}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  >
                    {DISTRIBUTION_PROFILES.map(profile => <option key={profile.id} value={profile.id}>{profile.label}</option>)}
                  </select>
                  <p className="mt-1 text-xs text-slate-600">Solo prepara categorías sugeridas. Puedes vender otros productos y cambiar el rubro después.</p>
                </div>
              )}

              {/* Paletas */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Selecciona una paleta de marca
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {BRAND_PALETTES.map((palette) => (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => setSelectedPalette(palette)}
                      className={`p-3 rounded-xl border text-left text-xs transition cursor-pointer flex items-center justify-between ${
                        selectedPalette.id === palette.id
                          ? 'border-slate-900 bg-slate-900/5 font-bold text-slate-950 ring-1 ring-slate-900'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-1">
                          <span
                            className="w-4 h-4 rounded-full border border-white"
                            style={{ backgroundColor: palette.primary }}
                          />
                          <span
                            className="w-4 h-4 rounded-full border border-white"
                            style={{ backgroundColor: palette.accent }}
                          />
                        </div>
                        <span>{palette.name}</span>
                      </div>
                      {selectedPalette.id === palette.id && (
                        <Check className="w-3.5 h-3.5 text-slate-900" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition shadow-xs cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <span>Continuar al resumen final</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* PASO 5: REVISIÓN / RESUMEN PREVIO */}
          {currentStep === 5 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="text-center space-y-2">
                <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                  Paso 5 de 5
                </span>
                <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight mt-2">
                  Revisa tu configuración
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                  Estos serán los datos iniciales de tu empresa cuando completes el registro y se active tu entorno.
                </p>
              </div>

              {/* Resumen en tarjeta */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Cuenta administradora:</span>
                  <span className="font-bold text-slate-900">{fullName} ({email})</span>
                </div>
                {selectedTemplate === 'route_distribution' && (
                  <div className="flex justify-between py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Rubro:</span>
                    <span className="font-bold text-slate-900">{DISTRIBUTION_PROFILES.find(profile => profile.id === industryProfile)?.label}</span>
                  </div>
                )}
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Empresa:</span>
                  <span className="font-bold text-slate-900">{companyName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Plantilla seleccionada:</span>
                  <span className="font-bold text-slate-900">
                    {getPublicTemplate(selectedTemplate).title}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Sucursal inicial:</span>
                  <span className="font-bold text-slate-900">Sucursal principal</span>
                </div>
                <div className="flex justify-between py-1 items-center">
                  <span className="text-slate-500">Paleta de marca:</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: selectedPalette.primary }}
                    />
                    <span>{selectedPalette.name}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                {trial && <label className="block text-sm leading-6 text-slate-700">
                  <input type="checkbox" checked={agreement} onChange={event => setAgreement(event.target.checked)} /> Acepto los{' '}
                  <a className="underline" href="/terminos.html" target="_blank" rel="noreferrer">términos</a> y he leído las políticas de{' '}
                  <a className="underline" href="/privacidad.html" target="_blank" rel="noreferrer">privacidad</a> y{' '}
                  <a className="underline" href="/reembolsos.html" target="_blank" rel="noreferrer">reembolsos</a>.
                  Tendré 14 días de prueba sin tarjeta ni cobro automático.
                </label>}
                {registerError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl font-medium" role="alert">
                    {registerError}
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleCompleteRegistration}
                  disabled={submitting || (trial && !agreement)}
                  className={`w-full py-3.5 text-sm font-bold text-white rounded-xl transition shadow-xs flex items-center justify-center gap-2 ${
                    submitting ? 'bg-slate-400 cursor-not-allowed opacity-90' : 'bg-slate-900 hover:bg-slate-800 cursor-pointer'
                  }`}
                >
                  <span>
                    {submitting
                      ? (onboardingRetryNeeded ? 'Activando tu empresa...' : 'Creando tu empresa...')
                      : (sentTo ? 'Ya verifiqué mi correo · Activar prueba' : onboardingRetryNeeded ? 'Reintentar activación' : 'Crear mi empresa')}
                  </span>
                </button>

                <p className="text-[11px] text-slate-400 text-center leading-relaxed">
                  Al crear tu empresa, se inicializará automáticamente tu entorno seguro y roles de acceso.
                </p>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    disabled={submitting}
                    className="text-xs text-slate-600 hover:text-slate-950 font-semibold underline cursor-pointer"
                  >
                    Editar datos configurados
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer discreto */}
      <div className="w-full max-w-5xl mx-auto px-4 py-4 text-center text-xs text-slate-400">
        PACHAX Software Empresarial Adaptable • Registro de nuevas organizaciones
      </div>
    </main>
  )
}
