# Continuidad del proyecto PACHAX

## Comercio · catálogo y ventas · 30/12/2026

Rama codex/comercio-cuentas-polar. Variantes, combinados con descuento de componentes, descuentos por empleado, precios por lote con reversión, confirmación QR manual y calibración local. El informe por SKU distribuye el descuento en centavos. Ver [detalle y pendientes](docs/COMERCIO-POLAR.md). Pasaron cuatro pruebas simuladas, TypeScript, compilación de emulador y comprobación móvil con datos de prueba. Sin PR ni producción.

## Comercio · tickets y precios · 29/12/2026

Segunda fase en rama. Vista previa térmica y logo monocromo de empresa en 58/80 mm, plantillas rápidas desde Bs 220, precio de Polar en USD separado. Prueba de vista previa móvil y raster en Chromium. Sin cambios en Expreso Punata, datos comerciales ni producción. Ver [alcance y pendientes](docs/COMERCIO-POLAR.md).

## Comercio y Polar · rama de trabajo 29/12/2026

Primera fase sin despliegue. Personalización por empresa mediante soporte auditado, etiquetas Code 128 y lector por SKU, páginas legales, registro verificado y prueba limitada a comercio, pago mensual y webhook. Registro y cobros cerrados por defecto. Ver [configuración y pendientes](docs/COMERCIO-POLAR.md). TypeScript, lint de las pantallas modificadas, compilación Vite de emulador y pruebas simuladas de retailLaunch. Pendientes la validación real en sandbox y la impresora física.


## Preparación comercial — estado vigente (09/11/2026)

- Entrega B: PR #37 borrador, rama `codex/commercial-admin-center-20261109`, commit funcional `99d6f3bee7a63e2e08d21887b9ce5a11cec488e2`; centro solo lectura del Platform Owner con ocho áreas, estados leídos del servidor y enlaces a pantallas existentes. TypeScript, ESLint, build emulador/aislamiento, tests de contrato/presentación y navegador autenticado en Emulator (390/1440 px) pasan; capturas en `docs/commercial-admin-evidence/`. CI fija Node 22 y Firebase CLI. No publica, cobra, abre captación ni crea empresas.
- Entrega A: PR #36 borrador, rama `codex/commercial-launch-contact-20261109`, HEAD `54b2c8e5431a93965f7351c846d9e77af2d6d4e7`; sus workflows Billing Core y Public landing/demo QA están verdes. CTA WhatsApp sin contacto oficial aprobado queda deshabilitado y no navega.
- Los bloqueos siguen: contacto oficial por confirmar, métodos de cobro sin publicar, precios/condiciones por aprobar, captación y autoservicio cerrados. Ambos PR siguen en borrador; no hubo merge, despliegue ni escritura en Production.

## Fase C.2

- La suite Platform pasó sus 77 comprobaciones en Node 22 con el fixture anual corregido y un secreto ficticio temporal del emulador. El PR backend #32 permanece separado de #31. La promoción automática de Vercel desde `main` impide conservar el deployment productivo actual si se integra el backend con la configuración vigente.

## Preparación de Fase C.1

- El contrato backend del plano de Restaurante comprueba colisiones dentro de la transacción y conserva la compatibilidad de las mesas sin posición. La publicación requiere autorización independiente para backend e interfaz. El [procedimiento de despliegue y reversión](docs/RESTAURANT-FLOOR-RELEASE.md) identifica el gateway, el orden de publicación y las verificaciones de cada etapa.

## Checkpoint Fase B.2 / PR #30 — 06/11/2026

- La matriz de landing ya cubre catálogo confirmado vacío y catálogo sintético con seis IDs oficiales, `coming_soon`, sin planes, precios ni extras. Las fichas sintéticas usan imágenes locales existentes y contacto reservado solo donde el contrato lo permite; el adaptador CDP responde solo a `getCatalog` en loopback, rechaza otras callables y nunca llega a `src` ni a un build de Production.
- El test de landing completa sus dos escenarios en 320, 360, 375, 390, 430, 768, 1024, 1440 y 1920 px. Hay además una regresión separada del gateway no disponible: fallback editorial correcto en 1440×900 y 390×844, sin Firebase ni requests externos. El test de integración de rutas puede verificar el fallback editorial si Functions no está disponible; no exige ofertas publicadas.
- Causa del 403 anterior: `publicCommercialGateway` enlaza `PUBLIC_COMMERCIAL_RATE_LIMIT_SECRET` al iniciar la Function. La regresión de interfaz no necesita esa Function ni ese secreto; se prueba en la frontera del catálogo local. No se intentó obtener ningún secreto y no se levantaron Functions para esta matriz.
- `test:demos-app-integration` pasó su matriz completa previa y los recorridos completos se validaron independientemente desde demo recién cargada y carrito vacío en 390 px y 1440 px. El recorrido de peso usa toque CDP real al producto, entrada de gramos mediante teclado CDP, cálculo, agregado y progreso; pago, carrito, diálogo y comprobante usan puntero real. Se cubren datos completos/vacíos, roles, reset, omisión, cambio/cierre/reapertura del Centro y ausencia de overflow.
- TypeScript, ESLint focal, `build:emulator` (incluye runtime aislado y auditoría de artefacto: 0 referencias prohibidas), fixture 4/4, aislamiento Preview 5/5, rutas demo 2/2, guard de demos y fallback Preview pasan. Landing reporta 0 requests externos/Production en ambos escenarios; integración completa 36 combinaciones de ruta/dataset/resolución, 0 requests Production, 0 errores de demos y CSP `connect-src 'none'`. El recorrido de unidad también usa búsqueda por teclado; peso usa toque al producto y teclado real; checkout y comprobante usan puntero, con evidencia móvil visible.
- La rama es `codex/pachax-retail-tutorial-production-followup-20261106`, aún sin commit/push de estos cambios. No se tocó Billing Core, Firebase Production, precios ni operaciones comerciales; no se integró PR #30 y no se desplegó. Sigue la revisión final del diff, commit/push, actualización del PR y espera de CI; la integración permanece condicionada a todos los gates. Mapas de Restaurante/Nightclub continúan pendientes y no iniciados.

## Seguimiento posterior al merge de Fase B — 06/11/2026

- PR #29 quedó fusionado a `main` en `94fb4b64163efbc0bf00383e8385dfd6f7f58ebb`; el deployment de Vercel Production asociado está READY. La demo de Comercio carga desde la sección pública y el Centro abre con cinco recorridos.
- En una comprobación real con puntero del recorrido por peso se detectó que el panel sticky podía cubrir el primer producto en el POS embebido. El código del Centro también quedaba por debajo del campo modal al desplazarse a ese producto. La corrección elimina la adhesión que superponía el catálogo y fortalece la prueba para usar un puntero real y verificar el foco del campo de gramos.
- La corrección está aislada en `codex/pachax-retail-tutorial-production-followup-20261106`, basada en `origin/main` del merge de PR #29. TypeScript, ESLint focal, build de emulador, rutas demo, contrato de integración, guard de runtime aislado, aislamiento Firebase y cinco recorridos de la demo pasan; el runner informa 0 solicitudes a Firebase Production.
- La regresión de landing no concluyó: el servidor local no pudo verificar el estado de ofertas porque los emuladores/comercial config no estaban disponibles (`ERR_CONNECTION_REFUSED`); la prueba terminó en una aserción de precios ajena al runtime aislado. No se ejecutó ninguna escritura.
- Se prepara un PR correctivo separado para revisión; no se hizo merge ni despliegue de este follow-up. Billing Core, Firebase, Auth, App Check, Functions, Rules y otras plantillas permanecen sin cambios. El rediseño de mapas de Restaurante sigue pendiente y no se inició.

# Hotfix: demos aisladas embebibles solo same-origin (06/11/2026)

- Tras integrar PR #27 (`69c77d9`) y revisar `https://platform.pachax.net`, las demos Hamburger/Retail cargaban por ruta independiente, pero la landing recibía el rechazo de conexión dentro de Tutoriales. Los encabezados de `/demo/hamburger`, `/demo/retail` y `/demo-isolated.html` imponían `frame-ancestors 'none'` y `X-Frame-Options: DENY`; el marcador runtime nunca podía llegar al host.
- Hotfix aislado desde `origin/main` `69c77d9`, rama `codex/pachax-public-demo-iframe-csp-20261106`. El cambio acota el permiso de framing a mismo origen (`frame-ancestors 'self'` + `SAMEORIGIN`). Conserva `connect-src 'none'`, `frame-src 'none'`, el guard de red, assets aislados, `no-store`, `no-referrer` y `nosniff`. No habilita peticiones externas, no toca Firebase ni modifica la experiencia de demos independientes.
- Prueba nueva: `test:demos-app-integration` comprueba los headers y carga ambos runtimes aislados dentro de la sección Tutoriales, verificando status `Demo lista` y el producto correcto. Build emulador, TypeScript, ESLint focal, guards de aislamiento y rutas, integración responsive (Hamburger/Retail completo y vacío en escritorio y móvil, navegación y montaje embebido), landing browser en nueve resoluciones (320–1920 px) y `git diff --check` pasan en esta rama.
- Deployment Production de PR #27 `dpl_6k7FrZ7QLBG3JEHA3c9USpDwZSNh` quedó READY en SHA `69c77d9`. La prueba de esa versión confirmó: Restaurante Rápido abre como ruta independiente, el Centro de aprendizaje se abre y el recorrido avanza; Comercio permite agregar Helado artesanal a 325 g y Café Latte, total local ficticio Bs 37.50, confirmar el cobro, mostrar comprobante `TCK-4302` y reiniciar. Comercio aún no tiene Centro de tutoriales. La falla estaba solo en el embedding de la landing.

# PACHAX — confiabilidad de demos públicas y tutoriales (06/11/2026)

- Trabajo aislado en `C:\PACHAX-worktrees\pachax-public-demo-tutorial-reliability-20261106`, rama `codex/pachax-public-demo-tutorial-reliability-20261106`. Inició desde `origin/main` `0a2fabd559b167abd8757775102c1b0d6a8459fa`; antes de entregar se avanzó por fast-forward, sin conflictos, hasta `66bb907` (PR #25). No se modificaron otros worktrees, Billing Core, precios, Auth, Functions ni Rules.
- Causa de la carga incorrecta en tutoriales: Vercel y Vite enrutan Restaurante Rápido y Comercio a `demo-isolated.html`. Ese runtime publica `[data-demo-only-ready="true"]`; la landing solo esperaba el marcador `[data-demo-runtime-ready="true"]` de `demo.html`, y además confiaba en `iframe.onload`. Así podía informar carga sin montaje o quedarse en «Cargando demo» aunque el POS ya estaba disponible. El descarte de la bienvenida también agotaba sus reintentos antes de que algunos montajes móviles terminaran.
- Corrección: el handshake de Tutoriales reconoce ambos marcadores y solo habilita acciones después del montaje; un error del iframe o un runtime que no aparece tras el timeout da un estado accesible con «Reintentar» y enlace a la demo completa. Los timers se ejecutan desde la página anfitriona, también si el iframe queda en otro origen. La bienvenida de Restaurante y Restaurante Rápido reintenta su cierre durante la inicialización retardada. Comercio sigue indicando que aún no tiene Centro de tutoriales.
- QA: `npm run typecheck`, ESLint focal y `npm run build:emulator` PASS. `npm run test:landing-browser` PASS en 320×740, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1440×900 y 1920×1080; valida cinco runtimes, el Centro de Restaurante Rápido, la ausencia de un tutorial de Comercio no disponible y fallo/reintento móvil. `npm run test:demos-app-integration` PASS: rutas Hamburger/Retail completas y vacías en escritorio/móvil, reinicio, roles, navegación desde el catálogo, POS Retail por unidad y peso, cobro local y comprobante; 0 excepciones, 0 solicitudes externas desde demos aisladas y 0 llamadas a Firebase Production. `test:preview-firebase-isolation` 5/5, `test:free-demo-routes` 2/2 y `test:demos-only:guard` PASS. Tres `ERR_CONNECTION_REFUSED` del landing standalone corresponden a los emuladores detenidos; no hubo solicitudes a Production.
- Capturas de regresión quedan en `tmp/landing-regression-evidence/` (ignoradas por Git); evidencia de integración aislada en `docs/demo-app-integration-evidence/integration-browser.json`. El build emulador reportó warnings preexistentes de chunks grandes y un import dinámico inefectivo en Encomiendas.
- La inspección pública previa fue de solo lectura; la propia página inició solicitudes automáticas de catálogo/App Check que recibieron HTTP 401/403. No se ingresaron credenciales ni se realizaron escrituras. Toda prueba funcional posterior fue local con `VITE_USE_FIREBASE_EMULATOR=true` y `demo-pachax-platform`.
- Cierre/auditoría: al 06/11 `origin/main` avanzó a `9460d5a` mediante cambios documentales de PR #24; PR #24 figura MERGED, sin otros PR abiertos aparte de #27. `origin/main` se integró localmente en esta rama con `6ea890d`; Git auto-combinó únicamente `CONTEXTO.md`, sin conflicto ni cambios de producto. El diff de #27 contra el main actual sigue limitado a los seis archivos esperados (continuidad, dos runners, `DemoRuntime`, tutoriales y CSS); no contiene Billing Core, precios, Auth, Rules, Functions ni App Check.
- Revalidación sobre ese árbol combinado: `npm run typecheck`, ESLint focal, `npm run build:emulator`, `npm run test:landing-browser` en nueve resoluciones de 320 a 1920 px, `npm run test:demos-app-integration` (8 rutas/estados de Hamburger y Retail, más venta Retail ficticia), guards de Preview (5/5), rutas demo (2/2), guard del artefacto demo y `git diff --check`: PASS. Los artefactos JSON generados por los runners se restauraron; las capturas permanecen bajo `tmp/landing-regression-evidence/`. Build mantiene solo warnings existentes de chunks e import dinámico de Encomiendas.
- CI de #27 hasta este checkpoint: el workflow visible `Billing Core PR gate` terminó SUCCESS, pero no sustituye las pruebas focales anteriores. PR #27 aún está en borrador y su remoto no incluye todavía el merge local de `origin/main`; repetir checks después de publicar la rama sincronizada. Sin merge ni deployment Production en este checkpoint.
- Preparación Fase B — Centro de tutoriales interactivos de Comercio/Venta rápida: reutilizar como host de demos el selector y orquestación de `src/public/landing/GuidedTutorialsSection.tsx` (handshake de readiness, retry y fallbacks) y el marcador del runtime en `src/demo/DemoRuntime.tsx`. Para el aprendizaje dentro de la experiencia, revisar `RestaurantLearningCenter` y el modelo de recorridos `restaurantLearningCenter` consumidos por `RestaurantExperience`; adaptar su contrato de pasos/estado y accesibilidad a los flujos propios de `QuickRetailExperience`, sin anunciarlo hasta implementarlo y probarlo. El recorrido debe cubrir catálogo/productos, venta por unidad, peso manual, carrito, caja y comprobante; la venta simulada ya existente en `scripts/test-demo-app-integration-browser.mjs` sirve como base de fixtures/QA, no como tutorial UI. Esta fase no fue implementada.

## Corrección de scroll inicial de la portada (05/11/2026)

- Al montar Tutoriales, el tab activo llamaba `scrollIntoView` para centrarse horizontalmente. Como el navegador también alineaba el eje vertical, la página se deslizaba sola hasta la sección 5 al entrar a la home.
- La selección ahora ajusta el `scrollLeft` de su propio contenedor; no mueve el scroll vertical del documento. Las acciones de navegación que sí deben llevar a una sección mantienen su comportamiento explícito.
- Se agregó una regresión de navegador que verifica que la home permanezca en `scrollY = 0` después de montar. `npm run test:landing-browser` pasó en 320–1920 px, junto con `npm run typecheck`, ESLint focal, `npm run build:emulator`, `npm run test:preview-firebase-isolation` (5/5) y `git diff --check`.

## Rediseño de portada pública PACHAX Platform — fase 6 (05/11/2026)

- Trabajo en `codex/pachax-platform-home-redesign-20261104`, PR #23; inicio `3e42434292adf03041e0effd14cfeae28154d126`, `origin/main` ya integrado. Alcance: sección 6 de servicios, footer, fotografía editorial optimizada y documentación de roadmap interno. No se modifican las plantillas canónicas, backend, Firebase ni las secciones 1–5.
- La sección de servicios usa exclusivamente `publishedExtras` de `useCommercialConfig`; el catálogo publicado predeterminado solo permite mostrar una oferta confirmada y los demás extras permanecen en borrador. Si no hay extras publicados, el estado indica que los servicios están en preparación. Consultar y solicitar propuesta abre WhatsApp con mensajes diferentes al número oficial.
- El banner final usa una ilustración editorial generada para esta landing, con persona ficticia sin logo/identidad de empleada real; optimizada a WebP y atribuida en `docs/landing-assets.md`. El footer conserva solo navegación anclada, login y contactos verificados; quita «Crear empresa» porque el registro público está pausado y no enlaza políticas legales no publicadas.
- Roadmap posterior (fuera del PR #23): Centro de tutoriales de Comercio; mapa interactivo de mesas de Restaurante; mesas y zonas de Nightclub; auditoría visual de las cinco plantillas con sus identidades y funciones; después unificación de primitivas de capacitación y QA móvil. Crear ramas por área cuando se autoricen esas fases.
- QA Fase 6: `npm run typecheck`, ESLint focal, `npm run build:emulator`, `npm run test:preview-firebase-isolation` (5/5), contratos comercial/catálogo, `test:brand-palettes`, seguridad comercial (29 casos), `npm run test:landing-browser` en 320, 360, 375, 390, 430, 768, 1024, 1440 y 1920 px, prueba de catálogo fallback en 1440×900/390×844 y `git diff --check` PASS. El artefacto demo aislado registra 100 archivos y 0 referencias prohibidas. Build estándar/Production no ejecutado: no se usan credenciales ni variables productivas en este worktree.
- La inspección visual confirmó continuidad del navy, layout y CTAs mobile y footer; las capturas integrales de 1920, 1440, 390, 375 y 320, sección 6, transición 5→6 y footer quedan en `tmp/landing-regression-evidence/` (ignoradas por Git). Los tests browser verifican las dos consultas con mensajes WhatsApp distintos, el número oficial y el fallback sin servicios publicados. No hubo cambios en las fases 1–5.
- Desde el inicio del trabajo, PR #22 se integró a `main` como `b55c0e3ddd75a2a75264e49c2b6ce480202b80a4`. La rama se actualizó localmente desde `origin/main` `b55c0e3ddd75a2a75264e49c2b6ce480202b80a4`, que ya incluye PR #22. La integración tuvo conflictos solo en `CONTEXTO.md` y en el manifiesto generado; se conservaron ambos historiales, el manifiesto se regeneró y no hubo conflictos en los módulos de la landing. La nota de privacidad incorporada por PR #22 está marcada como borrador, por lo que no se enlaza desde el footer. PR #23 seguía pendiente al momento de ese checkpoint.

## Habilitación comercial manual — borradores y verificaciones (05/11/2026)

### Entrega C — QR privado y moneda de transferencia (09/11/2026)

- Se prepara una actualización aislada para la configuración de cobros manuales. El QR raster se recibe junto con `saveManualPaymentMethods`, se almacena en un objeto privado del bucket mediante Admin SDK y la configuración conserva solo la ruta. El portal tenant recibe bytes únicamente después de validar en servidor al propietario activo; no se genera download token ni se modifica `firebase/storage.rules`, cuyo cierre predeterminado sigue bloqueando el acceso cliente.
- PNG/JPG/WebP limitados a 512 KB, versión esperada para evitar sobrescrituras obsoletas, auditoría, reemplazo y retiro del objeto anterior. Admin muestra vista previa autenticada; las URLs HTTPS previas mantienen compatibilidad. Transferencias requieren banco, titular, identificador y moneda elegida explícitamente (BOB/USD), sin valores predeterminados.
- Rama `codex/commercial-qr-storage-20261109`, base `origin/main` `8decb7b263ffe2f66a1314ec02e8dd73c268dc04`; PR separado en preparación. QA de backend/Storage Emulators, Billing Core (34 aserciones), TypeScript, ESLint y build de emulador/bundle aislado pasan. La regresión local del navegador Billing UI se detuvo antes de renderizar login Admin; se deja pendiente de confirmación en CI Node 22. No se cargaron datos bancarios reales ni se consultó o modificó Production.
- Antes de un despliegue, identificar el runtime service account del `platformGateway` y conceder acceso de objetos con alcance condicional al prefijo QR; esa IAM de Production no fue revisada ni cambiada. No habilitar métodos hasta que el propietario confirme el QR, banco, titular, cuenta, moneda, instrucciones y disponibilidad. El workflow nuevo ejecuta pruebas con `demo-pachax-platform`; no se desplegaron Functions ni Rules.

- Trabajo documental aislado en `C:/PACHAX-worktrees/commercial-enablement-manual-20261105`, rama `codex/commercial-enablement-manual-20261105`, actualizado por fast-forward sobre `origin/main` `1e9b8d5ee10c5948c13c81f65bc8caef6cd45daf`. No hay cambios de código, configuración bancaria, Firebase, Functions, Rules, Vercel ni datos comerciales. No hubo push, merge ni despliegue. Los borradores están en `docs/commercial-enablement/` y no son condiciones vigentes.
- Revisión de solo lectura de Vercel confirma `pachax-app` Production READY en SHA `1e9b8d5ee10c5948c13c81f65bc8caef6cd45daf` (deployment `dpl_4gysSW18U9MnZxW3TNrsXzN9V1af`). No se pudo completar autenticación real de Platform Owner: el control de navegador no pudo iniciar/recuperar la página. No se leyeron contratos, suscripciones, métodos configurados ni módulos en Firestore Production; queda la comprobación manual pendiente en `https://platform.pachax.net/admin` → Facturación, Configuración de métodos, Contratos/Suscripciones y Módulos.
- El código ya contiene formulario Owner-only para métodos globales QR/transferencia, guardado por `saveManualPaymentMethods` con validación, transacción, versionado e ID idempotente y evento de auditoría; Finance solo lectura. El portal tenant muestra los campos autorizados solo cuando `available=true`; reportar referencia deja `pending_review` y no confirma dinero. QR requiere URL HTTPS existente (no hay carga de imagen), transferencia exige banco/titular/identificador, WhatsApp requiere formato internacional y texto de instrucciones máximo 1000 caracteres. No se configuraron ni habilitaron métodos.
- Se documentó propuesta de política y SOP manual, matriz de tarifas sin valores, borrador contractual y checklist legal/privacidad. El aviso público existente sigue marcado BORRADOR; no se editó ni habilitó el formulario. Decisiones pendientes incluyen importes/moneda, datos bancarios oficiales, política de cancelación/reembolso, SLA, domicilio de notificación no residencial y revisión legal/tributaria.
- Hallazgo comercial que requiere resolución antes de tarifas anuales: el editor de Admin etiqueta `annualPriceUSD` como equivalente mensual para ciclo anual, pero el backend usa ese número como total de cada período anual. No se cambió código ni se configuraron precios; no publicar tarifas anuales hasta acordar semántica y probar end-to-end. La mensualidad personalizada sí admite anualidad vacía.
- Coexistencia: PR #23 se integró externamente a `main` en `1e9b8d5ee10c5948c13c81f65bc8caef6cd45daf` durante esta tarea. El worktree del rediseño (`C:/PACHAX-worktrees/pachax-platform-home-redesign-20261104`, head `576b415e1840616b996a32edeeb19d2c649019b1`) no se modificó. La única superposición textual fue `CONTEXTO.md`; se preservó el checkpoint de ambas ramas al actualizar esta rama por fast-forward. No se tocaron sus archivos visuales, `src/admin/store/commercialConfigStore.ts` ni otros módulos del rediseño. El estado local previo de `codex/commercial-monthly-quote` se preservó.
- Verificación del trabajo: documentación revisada contra `docs/BILLING-CORE-MANUAL-2.md`, `CommercialBillingSection.tsx`, `commercialBilling.cjs`, `TenantBillingPortal.tsx`, `PlansSection.tsx` y `src/admin/types.ts`. `git diff --check` ejecutado para el cambio documental. Tests/build no ejecutados: no hubo cambios de aplicación.
- Estado: **preparación documental completa; habilitación real de cobros NO-GO** hasta que Owner revise Admin con sesión autorizada, complete/verifique datos bancarios oficiales, apruebe precios (y resuelva unidad anual), documentos legales/tributarios y active los métodos conscientemente. Registro público, formulario, planes y cobros automáticos no se habilitaron.
## Billing Core Manual 2.0 — candidata local para revisión (04/11/2026)

- Implementación aislada en `C:\PACHAX-worktrees\billing-manual-2-20261104`, rama `codex/billing-manual-2-20261104`, desde `origin/main` `72acc1649d781702fa8536061b3bdf3bdf49d24b`. No se integraron ramas de Gemini, Darío ni del worktree QA privado. No hubo push, merge ni despliegues; Production, Preview, IAM, Rules productivas y tenants reales permanecen intactos.
- Billing Core manual extiende contratos y gateways existentes. Cotización mensual permite anualidad vacía; mantiene snapshots de tarifas, cargos y extras. Referencias de transferencia/QR no se convierten en pago hasta conciliación manual Owner/Finance. Prepago permitido: 1/2/3/6/12 meses y 1/2/3/5 años. Renovación anticipada y durante gracia preserva el tiempo pagado; después de gracia inicia período nuevo. Se probaron fechas `America/La_Paz`, fin de mes, años bisiestos y límites exactos de vencimiento/gracia.
- Admin Facturación incorpora consulta paginada, renovación y prepago, revisión/conciliación/rechazo, suspensión y reactivación autorizadas, configuración privada de métodos, notas internas auditadas, corrección no destructiva de cargos no pagados y confirmaciones de acciones. Se añadió portal privado `Mi empresa → Suscripción y pagos` a las cinco experiencias; accesible al propietario, con estado, período, cargos/pagos, instrucciones y referencia pendiente. La referencia no confirma ingreso. El acceso operativo se bloquea tras gracia solo en tenants con `billingEnforcement`; legacy conserva compatibilidad.
- Pruebas con Node 22.23.4: `test:platform` **302/302**; Billing Emulator **29** comprobaciones; Platform Security Emulator **77**; alta asistida **13**; aritmética de facturación PASS. Billing Emulator cubre ahora el flujo mensual sin plan publicado —cotización, aceptación, referencia pendiente, conciliación, alta asistida, Auth y permiso del propietario— para las cinco plantillas. Chrome autenticado en emuladores: Admin Billing en 390×844/1440×900, notas/corrección persistidas; portal en las cinco plantillas en ambos tamaños; aviso previo al vencimiento; Retail referencia de pago ficticia queda `pending_review`; ajustes de Retail/Hamburger/Restaurante y listener de caja Hamburger pasan. Runner `test-template-settings-browser.mjs` tuvo un primer fallo por esperar el nombre original del negocio después de que el propio test lo cambió; ajustado el selector a marcadores de sesión. Otro intento chocó con emuladores activos del worktree de Embutidos San José y con puertos estándar no disponibles; no se detuvieron esos procesos. Se añadió `firebase.billing-browser-test.json` en puertos aislados y se conectaron los puertos Firebase locales al Vite runner; la ejecución final pasó con código 0 y limpió las fixtures. Se añadió `npm run test:billing-browser-emulator`.
- `build:functions-core`, `build:rules`, `typecheck`, `build:emulator`, ESLint focal y `git diff --check` PASS. Build de demos: 96 archivos, 0 sourcemaps, 0 referencias prohibidas. Se regeneró el manifiesto de artefacto porque los hashes/tamaño del build actual cambiaron; no se cambiaron Rules. Advertencias existentes de chunks grandes y de importación dinámica en código de Encomiendas; no se modificó Gemini.
- En Platform Security se utilizó un secreto aleatorio ficticio solo para Functions Emulator; el archivo `functions/.secret.local` se retiró y se verificó ausente. Las escrituras de pruebas se limitaron al proyecto `demo-pachax-platform`. No hubo cobro, transferencia, QR bancario, factura fiscal ni conciliación real.
- Detalles, contratos y limitaciones: [docs/BILLING-CORE-MANUAL-2.md](docs/BILLING-CORE-MANUAL-2.md). Antes de Production se requiere revisión del candidato y release de tres índices Billing aditivos (esperar READY), `platformGateway`, `tenantGateway` y frontend; este diff no cambia Firestore Rules. Falta configurar QR/cuenta/instrucciones oficiales aprobadas, validar proceso fiscal/contable y aprobar términos. No hay pasarela ni automatización WhatsApp. Corrección de pagos confirmados/parciales no está permitida; se requiere proceso compensatorio auditado. El historial/resumen Admin es paginado y no representa un agregado ilimitado.
- Estado: **GO técnico local para revisión**, no autorización de publicación ni habilitación comercial. Billing 2.0 queda cerrado en esta candidata; no iniciar el siguiente bloque desde este checkpoint.

## Rediseño de portada pública PACHAX Platform — fase 5 (04/11/2026)

- Continúa en `codex/pachax-platform-home-redesign-20261104`, PR #23; `origin/main` permanece integrado. El cambio se limita a la sección pública Tutoriales, su CSS y el test de navegador; no cambia plantillas canónicas, backend, precios, Functions, Rules ni configuración Firebase.
- La sección reemplaza escenas JSX editoriales por las cinco demos públicas actuales: Restaurante con salón, Producción y Distribución, Nightclub & Lounge, Restaurante Rápido y Comercio. Cada selector valida `isPublicDemoEnabled`; las rutas usan `buildDemoUrl(..., 'full')`, Distribución conserva su `tour=start` soportado y los CTA abren la demo auténtica.
- Restaurante y Restaurante Rápido muestran el workspace sin la bienvenida de primera ejecución que lo cubre; esta se omite solo en la demo local al elegir la opción propia «Saltar por ahora». El CTA de guía abre el Centro de aprendizaje real. Distribución abre su centro real. Nightclub abre su tutorial contextual. Comercio declara claramente que tiene POS interactivo pero aún no un Centro de tutoriales integrado; no se le atribuye una guía inexistente.
- El texto aclara que la práctica ocurre en modo demo con datos ficticios. No se presenta el demo como operación de tenant. La auditoría previa de rutas, centros reales, adaptadores y límites está en `docs/landing-tutorials-audit.md`.
- Capturas de sección y guías reales están en `tmp/landing-regression-evidence/` (artefactos locales ignorados): `1440-tutorials-full.png`, `390-tutorials-full.png`, `1440-tutorials-restaurant-learning-center.png`, `1440-tutorials-distribution-guide.png` y `1440-tutorials-nightclub-guide.png`; transición de sección 4→5 incluida.
- QA Fase 5: `npm run typecheck`, ESLint focal, build emulador con guard de artefacto aislado (99 archivos, 0 referencias prohibidas), guard Firebase de Preview (5/5) y `npm run test:landing-browser` en 9 anchos (320, 360, 375, 390, 430, 768, 1024, 1440, 1920) PASS. Browser comprueba navegación de los cinco demos, centros/tutoriales existentes, cierre/reinicio y overflow; se conservan las regresiones de las secciones 1–4.
- Build estándar necesita variables Firebase que no están configuradas en este checkout, así que se usó `npm run build:emulator` con el proyecto demo autorizado. No se usaron variables ni credenciales de Production. El build conserva advertencias existentes por chunks grandes e import dinámico inefectivo.
- Pendiente al registrar este checkpoint: commit/publicar la rama por petición de esta fase, actualizar PR #23 y confirmar Vercel Preview protegido para el SHA final. No cambiar SSO/variables compartidas, no desplegar ni alterar Production y no hacer merge.

## Rediseño de portada pública PACHAX Platform — fase 4 (04/11/2026)

- Continúa en `codex/pachax-platform-home-redesign-20261104`, PR #23. `origin/main` (`72acc1649d781702fa8536061b3bdf3bdf49d24b`) es ancestro de la rama; las fases 1–3 permanecen intactas. No se hicieron cambios de backend, contratación, reglas ni Firebase.
- `RealOnboardingSection.tsx` ahora presenta una composición de dos zonas en escritorio y una secuencia vertical en móvil/tablet. El marco laptop y teléfono comparten un único simulador React y estado para cuatro pasos: entidad legal, plantilla operativa, identidad y marca, y aprovisionamiento. Se reutiliza el wordmark/isotipo local existente y `BRAND_PALETTES`; no se añadieron assets externos.
- El simulador usa datos demostrativos no operativos, permite seleccionar Restaurante con salón, Distribución o Nightclub y cambiar una paleta. El paso 4 es una vista de resultado ilustrativa: no crea tenant, sucursal, usuario o caja ni invoca Firebase/Functions. Se añadió barra lateral visual solo en la laptop, sin controles duplicados.
- `PUBLIC_TENANT_SELF_SERVICE_CREATION_ENABLED` continúa en `false` y `/register` presenta el aviso de creación autónoma pausada. Por ello, la sección evita prometer activación «en minutos» y el CTA consulta implementación asistida por el WhatsApp oficial; no habilita el registro ni aprovisionamiento público.
- Capturas de la sección completa, transición 3→4 y pasos 1–4, en `tmp/landing-regression-evidence/` (artefactos locales ignorados): prefijos `1440-`, `390-` y `1920-`; los ocho viewports del browser test cubren también 320, 375, 430, 768 y 1024 px.
- QA Fase 4: `npm run typecheck` PASS; `npm run build` PASS (configuración local de Preview visual ficticia; build aislado auditó 0 referencias prohibidas); ESLint focal PASS; `npm run test:preview-firebase-isolation` 5/5; `npm run test:landing-browser` PASS en 8 anchos, pasos, navegación anterior/siguiente, teclado, selección de plantilla/paleta, CTA, cero solicitudes Firebase/Functions en la interacción y cero errores de navegador; `npm run test:public-catalog-fallback-browser` PASS en 1440×900/390×844; `npm run test:brand-palettes`, `test:commercial-catalog-contract`, `test:commercial-presentation` y `git diff --check` PASS.
- Limitación comercial conservada: la Preview visual no aprovisiona empresas y el registro autónomo sigue pausado; el simulador no es un formulario real. La captura no presenta empresas, credenciales, tenant IDs ni estados de activación ejecutados.
- Pendiente al registrar este checkpoint: publicar el commit de Fase 4 en la rama existente y comprobar el deployment Vercel Preview generado para ese SHA. No publicar ni promover a Production, no cambiar variables/SSO compartidas y no hacer merge del PR.

## Rediseño de portada pública PACHAX Platform — fase 3 (04/11/2026)

- Rama `codex/pachax-platform-home-redesign-20261104`, PR #23 abierta; HEAD de inicio `a0b6ba8ecd0771a8df8c0db1bb92592d19fa9a9`. `origin/main` (`72acc1649d781702fa8536061b3bdf3bdf49d24b`) ya era ancestro de la rama. Solo se cambió la sección de Planes, su detalle y pruebas asociadas; las secciones 1 y 2 conservaron su código y regresión visual.
- Sección 3 ahora presenta dos tarjetas principales paralelas: Implementación Asistida y Activación Directa, sobre `PachaxBrandBackground`. Adaptación de una columna para móvil/tablet; fotos con corte diagonal, cierre cyan, beneficios compactos y acciones de contorno. Los detalles comerciales viven en un único diálogo accesible y desplazable.
- La implementación conserva plantillas y ofertas publicadas, selección de Restaurante Rápido/Comercio, niveles, features, moneda, precios/ciclos aprobados, WhatsApp y demos existentes. Al navegar desde «Ver planes» de sección 2, activa la solución elegida y abre el detalle. En fallback o error no muestra precio de referencia ni afirma que haya ofertas; el texto comercial no promete activación inmediata. No se alteró backend, modelo comercial ni Firebase.
- Las capturas locales ignoradas están en `tmp/landing-regression-evidence/`: sección 3 desktop/móvil, transiciones sección 2→3, los dos detalles, hero y catálogo regresivos. La vista de Preview visual no contiene planes publicados, así que el estado capturado muestra correctamente «Ofertas por verificar»; la oferta publicada se valida por el contrato comercial filtrado, no con un precio inventado.
- QA local: `npm run typecheck` y build de producción + artefactos demo PASS; ESLint focal PASS; `npm run test:preview-firebase-isolation` 5/5; `npm run test:landing-browser` PASS en 320, 375, 390, 430, 768, 1024, 1440 y 1920 px, incluyendo CTA, foco, diálogo y selección de Comercio; fallback Preview 1440×900 y 390×844 PASS con cero solicitudes externas; contratos/comercial presentation PASS; `git diff --check` PASS. Build conserva advertencias existentes de chunks grandes y de import dinámico inefectivo fuera de esta landing.
- `hamburger-counter.webp` conserva su atribución Unsplash. `distribution-concept.webp` es un asset de landing existente; su registro de origen/licencia no aparece en el repositorio y esa limitación se documenta en `docs/landing-assets.md`.
- Implementación de Fase 3 publicada en `codex/pachax-platform-home-redesign-20261104`. Las deployments de revisión Vercel quedaron READY con destino Preview y HTTP 200; la última corresponde al checkpoint documental anterior. El cuerpo del PR #23 está actualizado y sigue abierto en borrador. Un intento del runner headless contra el enlace protegido no cargó el logo al probar directamente la URL; el fetch autenticado de Vercel sí confirmó HTTP 200 para HTML y asset. La revisión responsive completa quedó validada localmente en los ocho viewports. Firebase Production, SSO y variables compartidas permanecen sin cambios.

## Rediseño de portada pública PACHAX Platform — fase 2 (04/11/2026)

- Rama aislada `codex/pachax-platform-home-redesign-20261104`, PR #23 abierta en borrador; basada en `origin/main` `72acc1649d781702fa8536061b3bdf3bdf49d24b`. La fase continúa el rediseño de portada, sin tocar módulos tenant ni trabajo paralelo.
- Sección 2 implementada: seis soluciones oficiales en orden comercial, tarjetas con imagen diagonal a la derecha, grilla 3×2 desktop y lista completa en móvil; detalles accesibles con capacidades, estado de demo y CTA existente. «Solución a medida» conserva flujo de cotización como servicio. Se retira la franja genérica previa al catálogo para mantener continuidad editorial.
- Se usa una fotografía comercial de mostrador de Harrison Plouzek bajo Unsplash License; atribución y fuente documentadas en `docs/landing-assets.md`.
- El Preview previo quedó bloqueado porque heredaba Firebase Production. El modo visual aislado no inicializa Firebase ni llama servicios externos; 13 variables ficticias están limitadas a Preview de esta rama y protegidas por huella/guard. Deployment `dpl_G2V6bCiqhYEF4rUwtx47eSrXSRaa` quedó READY para `c87f3a2` en `https://pachax-atx062z32-pachaxbo-8256s-projects.vercel.app/` (HTTP 200). El enlace temporal con acceso protegido está en la descripción del PR #23. No se cambian variables compartidas, Production, SSO ni la guarda fail-closed de staging.
- Verificación local: `npm run typecheck`, `npm run build` con placeholders ficticios de proceso, ESLint focal, `npm run test:preview-firebase-isolation` (5/5), `npm run test:landing-browser` (8 tamaños entre 320 y 1920 px, CTAs, detalles, teclado, foco, ruta de demo y sin overflow), `npm run test:public-catalog-fallback-browser` (1440×900/390×844; seis imágenes, planes sin precios ficticios y cero solicitudes externas) y `git diff --check` PASS. El build conserva solo advertencias previas de chunks grandes/import dinámico.
- Capturas regeneradas en `tmp/landing-regression-evidence/`: hero desktop/móvil, sección 2 completa desktop/móvil y transiciones. Servidor de esta rama comprobado en `http://127.0.0.1:5190/` y detenido después de la revisión. Commit de implementación `c87f3a2496eed7e39171505cec7220c00f000e4d`, publicado en la rama; PR #23 actualizada y aún en borrador.

## Rediseño de portada pública PACHAX Platform — fase 1 (04/11/2026)

- **Rama:** `codex/pachax-platform-home-redesign-20261104`, worktree aislado `C:\PACHAX-worktrees\pachax-platform-home-redesign-20261104`, basada en `origin/main` `72acc1649d781702fa8536061b3bdf3bdf49d24b`. El checkout y trabajo paralelo permanecen intactos. Solo cambios de interfaz pública; sin backend, despliegues ni datos.
- **Implementado:** nueva cabecera y hero con logotipos oficiales PACHAX, fondo oscuro continuo, mockup responsivo de producto, carrusel unificado desde plantillas publicadas y CTA hacia catálogo. Se conservan rutas y acciones reales, catálogo no disponible y estados reales; se identifican con claridad los datos de ejemplo del mockup. Los bloques posteriores conservan sus componentes/acciones, con ajustes tipográficos para continuidad del fondo.
- **Verificación:** `npm run typecheck` PASS. `npm run test:landing-browser` PASS en 320×740, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1440×900 y 1920×1080; capturas locales ignoradas en `tmp/landing-regression-evidence/`. `npm run test:public-catalog-fallback-browser` PASS en escritorio y móvil. Los registros del navegador no mostraron errores.
- **Build/lint:** `npm run build` PASS con valores ficticios `build-only-placeholder` solo en el entorno del proceso, sin crear archivos ni apuntar a un proyecto Firebase real; las advertencias de chunks grandes corresponden al bundle existente. ESLint focal de todos los archivos cambiados PASS. `npm run lint` global reportó 476 errores y 4 warnings repartidos en el repositorio, en módulos no pertenecientes a esta landing.
- **Entrega:** rama `codex/pachax-platform-home-redesign-20261104` publicada; PR #23 abierto en borrador contra `main`. Se creó una deployment Vercel sin destino Production desde el commit de la rama; el guard `assertPreviewFirebaseIsolation` la detuvo porque el entorno de Preview de `pachax-app` apunta a Firebase Production. No se abrió una URL funcional ni se modificó configuración/seguridad compartida. Para completar la revisión remota, configurar variables de Preview con el proyecto Emulator autorizado (`demo-pachax-platform`, emulator habilitado) o una configuración segura equivalente. La protección SSO del Preview sigue activa.

## QA comercial de cuatro plantillas — checkpoint local (31/10/2026)

- Rama aislada `codex/five-template-commercial-qa-20261031`, basada en `origin/main` `791c60c8074b5444edec7ef8a21e605b898e81b0`. Worktree ajeno `cambios-dario` sin cambios. Todo el trabajo QA usó `demo-pachax-platform` y Auth/Firestore/Functions Emulator; los datos se descartaron al cerrar la sesión. No se usó Production, Preview, Staging ni se escribieron datos reales.
- Node `22.23.4`. Pasan `build:functions-core`, `build:rules`, `typecheck`, `build:emulator`, `test:platform` (289/289), `test:restaurant` (117/117), `test:nightclub` (97/97), `test:distribution` (59), `test:documents-printing-core` (10/10), `test:assisted-tenant-onboarding` (13), `test:restaurant-backend` (57), `test:retail-tenant` (15), `test:nightclub-first-run` (15), `test:nightclub-orders-backend` (15), `test:tenant-core` (72) y `test:platform-security` (77 con secreto local ficticio). `test:platform-security` falló primero por no tener secreto demo configurado; se repitió correctamente con un valor ficticio local, eliminado al terminar.
- Un runner efímero creó mediante UI de Platform Owner cuatro contratos/cargos ficticios en el emulador, completó el alta asistida, estableció contraseña mediante el enlace one-time del Auth Emulator, y verificó login del propietario por `/login`, reload, tenantLink único y viewport móvil 390×844 sin overflow horizontal para Hamburger, Retail, Restaurante con salón y Nightclub. Vite/Chrome/emuladores cerraron naturalmente con código 0. El runner temporal se eliminó y no se conservó contraseña ni enlace.
- Además se completó en la UI autenticada de Retail: producto por unidad, ingreso auditado de 20 unidades, apertura de caja, cobro en efectivo de Bs 5 con cambio desde Bs 10, descuento de stock a 19, acción de comprobante y cierre con Bs 5 contados. Firestore Emulator confirmó una sola venta persistida de 500 minor units y el stock final. No se probó PDF/Excel de Retail porque las capacidades ficticias de exportación estaban deshabilitadas.
- **Alcance de UI pendiente:** no se completó el ciclo comercial de Hamburger, Restaurante con salón ni Nightclub desde la interfaz tenant; no se autenticó una cuenta de rol limitado en navegador. Las suites de dominio/backend y seguridad indicadas arriba sí pasan, pero no sustituyen esa evidencia de interfaz. Distribución conserva la evidencia previa de PR #17 (33/33 recorrido UI autenticado en emuladores). El viewport 1440×900 se usó en los smoke checks, pero no se midió ni certificó desbordamiento de escritorio para todas las pantallas. PDF/Excel interactivos y diálogo de impresión no se probaron en este recorrido; impresión física queda pendiente.
- Contratación pública, formulario de solicitud, autoservicio y pagos reales no se habilitaron. Los contratos y cargos para habilitar alta asistida fueron fixtures de emulador, no prueba de una venta/cobro real. No hay credenciales persistentes para revisión personal: Emulator se detuvo y sus datos efímeros desaparecieron. Para cinco accesos accesibles se requiere una sesión de emuladores viva en la máquina local con enlaces de un solo uso entregados de forma privada; no se publicarán credenciales ni se crearán cuentas de prueba en Production.
- Resultado provisional: Distribución conserva `GO CON LIMITACIONES` para piloto asistido según PR #17; Retail `GO CON LIMITACIONES` (ciclo de UI de venta/caja probado, roles limitados/exportaciones aún no validados en UI); Hamburger, Restaurante con salón y Nightclub `GO CON LIMITACIONES`, no certificadas integralmente por falta de recorridos tenant completos en navegador. No se introdujeron cambios funcionales ni se abrió PR.

## QA del primer piloto asistido de Distribución — checkpoint local (30/10/2026)

- Worktree aislado `C:\PACHAX-worktrees\first-client-qa-20261030`, rama `codex/first-client-qa-20261030`, basado exactamente en `origin/main` `e7f7197e7c16369c3e67360c406b526bf73c7403`. `cambios-dario` y los siete tenants de Production no se modificaron.
- Los seis fallos heredados de PDF/recibos e aislamiento de impresoras eran fixtures sin tenant activo, membresía/capacidad documental; impresiones cruzadas se rechazaban antes de llegar a la validación específica de empresa/sucursal. Fixtures ficticios activan tenant/membresía/capacidades documentales explícitas y limpian el contexto en `finally`; se prueban también denegaciones por tenant ausente o capacidad no contratada y motivos precisos de aislamiento.
- `build:functions-core`, typecheck `tsc -b` y `test:platform` bajo Node 22.23.4 pasan; suite completa **289/289**. Platform Security en Emulator con secreto local ficticio: **77 verificaciones PASS**; el archivo temporal de secreto fue eliminado y no se llamó Secret Manager productivo.
- Runner autenticado de Distribución actualizado para crear un contrato QA ficticio en el Emulator y completar el alta asistida desde la interfaz Platform Owner (sin `/register`); el propietario establece acceso desde UI. Recorrido en Chrome contra Auth/Firestore/Functions Emulator: **33/33 aserciones PASS**, incluye inventario/carga, despacho, venta, cobro de cartera, retorno y recepción, cierre, recibo PDF/compartir, y consulta de la venta desde Reportes → Productos. 390×844 y 1440×900 sin desbordamiento. `firebase emulators:exec` quedó activo después del resumen final y se interrumpió manualmente esa sesión tras las aserciones. Hardware ESC/POS/Bluetooth queda pendiente de equipo físico.
- Verificación read-only de Admin Production quedó incompleta: el resumen autenticado mostró 7 empresas activas; apertura de Clientes/Tenants agotó el intento de navegador. No se escribieron datos ni se eludió Authentication. Revisión manual pendiente en `/admin` → “Clientes / Tenants” para confirmar las siete filas y fechas.
- Cambios de este checkpoint son solo tests/fixtures, runner de QA y contexto; no hay cambios funcionales del producto. PR #17 draft publicada desde `codex/first-client-qa-20261030`; no se generó Preview (Vercel listó cero deployments para la rama), ni hubo merge o despliegue.

## Reports Core V1 — release y QA inicial posterior (30/10/2026)

- PR #14 (`8884ccd1a9249e0dcfe309b8d08079dcfed046b4`) quedó integrada en `main` mediante merge commit `9c4809c42b1112c96c2f134679d09c18412716ff`. Vercel `pachax-app` Production quedó READY en ese SHA. Functions coordinadas y READY: `platformGateway` `platformgateway-00011-qop`, `tenantGateway` `tenantgateway-00013-kiq`, `processTenantOperation` `processtenantoperation-00006-huc`; sin cambios de Rules, índices, Storage o IAM. Se registraron cero entradas ERROR de Cloud Run para esos servicios en los 20 minutos posteriores. No se escribieron datos productivos.
- Smoke test read-only en Chrome Production: landing, catálogo editorial, Admin resumen/login, Studio y rutas Hamburger/Retail Full/Empty cargaron; demos marcaron datos ficticios. El resumen Platform Owner mostró 7 empresas activas y 0 planes publicados. La sección Clientes/Tenants lanzó una excepción al formatear `createdAt` (`slice is not a function`). El componente y el serializer `tenantSummary` son idénticos a la versión previa de Reports Core; es un defecto heredado, no introducido por PR #14. Corrección focal aislada en `codex/admin-tenant-date-normalization`, con prueba para ISO, Date/Timestamp Firestore y valores ausentes/inválidos; no desplegada ni publicada.
- Suites de Node 22/emuladores ejecutadas antes del merge para Reports, Documents, capacidades, Platform Security, Restaurant, Retail, Nightclub y Distribution: PASS según los resultados de esta sesión. En este worktree para el hotfix, la prueba focal de fecha pasó 3/3 y `typecheck`/`git diff --check` pasaron en Node 24.13.0. Admin lista de tenants requiere el hotfix antes de considerar completa esa verificación operacional.
- El QA funcional disponible es mayormente de dominio/emulador y demos aisladas; impresión física no certificada. Límites históricos a mantener visibles: Restaurante (fuentes/listeners capados; sin histórico paginado completo), Nightclub (topes de listeners y legacy sin fecha de pago), Retail (historial con tope de 10.000) y Distribution (conserva sus reportes actuales y sus límites propios). No presentar reportes limitados como ilimitados.
- La suite agregada `npm run test:platform` ejecutada en el branch del hotfix falla en dos checks de frontera de módulos: PR #14 introdujo importaciones de `isDemoModeActive` desde `src/demo/core/demoContext` en `RestaurantReports.tsx` y `NightclubReports.tsx`. No se alteraron esos módulos de Dario/Helmy para este hotfix; queda como incidencia de arquitectura de Reports Core, sin error de runtime observado al abrir las plantillas. ESLint focal de `ClientsSection.tsx` también señala dos usos preexistentes de `any` en líneas anteriores al cambio; el helper nuevo no añade errores.

## Reports Core V1 — rama local de implementación (30/10/2026)

- Después del cierre de PR #13, `main` quedó en `6950552f647d867fc7bb31c393049ab7e1b721ea`. Reports Core se trabaja aisladamente en `codex/reports-core-v1`, desde ese SHA; no se modifica `main`, Gemini, Encomiendas, Staging ni Production.
- Se añadió `BusinessReportV1` con versión, tenant/sucursal/plantilla, identidad empresarial, período inclusivo en zona horaria IANA, completitud, conteo, advertencias y hojas; el adaptador documental rechaza explícitamente reportes parciales/desconocidos. La cobertura de zona horaria corrige medianoche UTC y respeta días DST de 23/25 horas.
- Comercio/Retail usa consulta server-side por sucursal/fechas con cursor y páginas de 100, sumarios de ventas/métodos y detalle de productos según capacidad. No exporta totales hasta terminar la paginación (máximo de UI 10.000 registros; excederlo bloquea exportación). La autorización de `reports.export` se vuelve a comprobar en `tenantGateway` para cualquier plantilla; UI no es frontera de seguridad.
- Distribución conserva `reportSheets` y sus cálculos; su exportación ahora reutiliza el exportador y branding común y comprueba la autorización server-side antes de exportar.
- Nightclub conserva sus cálculos, usa límites diarios de la zona comercial y el exportador/branding común. Cuando los listeners alcanzan sus topes conocidos (50 cierres, 200 rondas o pagos), se bloquean descargas de totales parciales. Aún se necesita consulta paginada server-side para históricos mayores.
- Pruebas nuevas en `tests/reportsCore.test.ts`: período inclusivo Bolivia, cambio DST, validación de contrato/completitud y capacidades legacy/enforcement. Suite de capacidades con Firestore Emulator prueba autorización backend de reportes básicos/detallados/exportables, membresía activa, rechazo de usuario sin login/inactivo y cambio de entitlement. Suite focal ejecutada: 4/4 reportes; `test:commercial-capabilities` PASS.
- Límites pendientes expresos: Restaurante Rápido y Restaurante con salón aún no tienen contrato de consulta histórica paginada y completitud; Restaurante salón usa movimientos capados a 100 y turnos a 20. No reportar esos historiales como completos ni calcular costos/consumo que no estén en fuentes conciliables. Encomiendas queda como adaptador futuro, sin editar archivos Gemini ni su demo. No se certifica hardware de impresión.
- El build normal exige variables Firebase y falló al no estar configuradas en este worktree; no se conectó a Production. Se preparará/verificará compilación aislada equivalente mediante configuración demo. Sin Preview ni deploy.

## Documentos/Impresión Core — revisión focal PR #13 (29/10/2026)

- La prueba de Restaurante ahora valida el iframe canónico de Studio: `/demo?template=${templateId}&embed=studio`; Restaurante pasó **117/117**.
- `DemoRuntime` activa un contexto documental local solo para embeds de Studio en el entrypoint aislado `/demo`, mediante una allowlist de Restaurante, Hamburger y Nightclub. La aplicación autenticada sin tenant sigue denegada, un tenant con enforcement no gana capacidades por entrar al contexto demo y Retail no activa el modo porque aún no ofrece adaptador documental en Studio. Prueba de comportamiento genera PDF para las tres demos y restaura el cierre al limpiar el contexto. La inspección visual del iframe quedó sin ejecutar: Computer Use bloqueó la sesión porque no pudo validar la URL actual de Chrome en Windows; no es un error observado de la aplicación.
- Verificación Node 22: PrintEngine **18/18**; Documentos Core **10/10**; Restaurante unitario **117/117** y backend **57/57**; Retail emulador **13 assertions**; Nightclub **97/97** y 15 flujos backend; Distribución **59 unitarias** y **21 E2E**; capacidades comerciales y Rules PASS (matriz por plantilla, cuotas concurrentes, legacy, rechazo de escrituras directas). `typecheck`, `build:functions-core`, `build:emulator`, ESLint focal y `git diff --check` PASS.
- La comparación ejecutada entre el helper de `origin/main` y el de PR #13 confirmó que el validador antiguo rechaza el snapshot que habilita recibos/impresión durante el ajuste transaccional de cuota de productos, mientras el nuevo lo acepta. Para evitar incompatibilidad de contrato, el release de capacidades documentales debe desplegar coordinadamente **`platformGateway`, `tenantGateway` y `processTenantOperation`**. No desplegados; PR #13 sigue sin merge.

## Documentos e Impresión Core V1 — correcciones focales para PR #13 (29/10/2026)

- Trabajo en `codex/documents-printing-core-v1`, inicialmente desde PR #13 `1a03d9870cdb6fa5d9254c95388c1f83046b91bb`; se preservan los módulos de Encomiendas/Gemini. Las tres fallas de PrintEngine se reprodujeron igual en la base `main` de PR #13: dos tests de lease compartían el singleton y el test de logo asumía una salida ESC/POS que no forma parte del contrato de URL de logo. Suite corregida con motor/storage aislado por caso y aserciones del raster ESC/POS y logo en diálogo web: **18/18 PASS en Node 22.23.4**.
- Controles: sin tenant activo, las capacidades se deniegan salvo contexto explícito de demo aislada; impresión autenticada comprueba tenant/sucursal activos y pertenencia de la impresora, y las reimpresiones requieren documento resuelto y pago confirmado. Estos controles del navegador no se presentan como barrera contra manipulación local; las capacidades y operaciones comerciales servidoras siguen gobernando datos y cuotas.
- Recibos: precuenta visible `PRECUENTA — PENDIENTE DE PAGO`; comprobante posterior `PAGO CONFIRMADO`, sin alterar importes ni escrituras financieras. Las reimpresiones confirmadas salen como `COPIA` en un trabajo aparte; no repiten ventas ni cobros. Un diálogo web abierto no se reporta como impresión física confirmada.
- Nightclub: impresión automática de barra desactivada en defaults para planes nuevos; recibos digitales se conservan. Matriz backend y flujos legacy no se redujeron de forma destructiva. Sin pruebas de impresoras/periféricos físicos.
- Verificaciones focales: PrintEngine 18/18, Documents Core 9/9, Commercial Capabilities, Retail tenant, Restaurant backend 57/57, Nightclub orders backend, Distribution universal E2E 21 assertions; suites frontend Restaurant 117/117, Nightclub 97/97, Distribution 59/59; typecheck y build completo `build:emulator` con Node 22 PASS. ESLint focal por ejecutar al cierre. No se usó Staging, Preview ni Production y no se desplegó nada.
- El `origin/main` visible avanzó a `88f0ebb9365d82c83acab016720524bf868cc39d` e incluye cambios recientes de Gemini/Encomiendas. Debe integrarse en esta rama propia y verificarse cuidadosamente antes de actualizar PR #13; no modificar código de Gemini. La actualización es un cambio compartido de `commercialCapabilities.cjs` (consumidores importadores: `platformGateway`, `tenantGateway`, `processTenantOperation` y entrypoints legacy `nightclub`, `operations`, `restaurant`, `retailTenant`, `tenants`; `commercialBilling` y `assistedTenantProvisioning` también lo importan). Un release del contrato de capacidades debe desplegar de forma coordinada todos los entrypoints desplegados que empaqueten ese módulo, verificando `functions/index`/codebases antes de decidir el conjunto final; no se despliega en esta PR.
- PR #13 continúa sin merge ni deploy. El próximo bloque después de su cierre es Reports Core V1; Distribución conserva sus reportes actuales.

## Cierre PR #12 y Documentos/Impresión Core V1 — checkpoint 29/10/2026

- **Planes y Capacidades Core V1 (PR #12):** release controlado integrado en `main` `97cd6bf3fc60f4ea1d6cdc64c9241c53b317ac8d`. Functions desplegadas selectivamente: `platformGateway` `platformgateway-00009-mon`, `tenantGateway` `tenantgateway-00011-fer` y `processTenantOperation` `processtenantoperation-00004-jun`. Rules desplegadas coinciden con SHA-256 `5BF9AF967C35852CEE21014343A8D05BC31D880C5B2998441B5613BA37EAD7A0`; respaldo en `C:\PACHAX\release-backups\pr12-20261029\`. Índice Retail aditivo `retailProducts(branchId ASC, active ASC)` quedó READY, sin quitar índices anteriores. Vercel `pachax-app` Production READY (`dpl_4ok7DhxhTxAefndQpFJEwDdyhU3C`, commit `97cd6bf`). Siete tenants existentes verificados intactos en lectura, ninguno recibió `billingEnforcement`; altas públicas y formulario permanecen cerrados. No se crearon datos de prueba en Production. Evidencia detallada: `docs/PLAN-CAPABILITIES-CORE-V1-RELEASE-REPORT.md`.
- **Staging:** queda pospuesto por decisión del propietario. No añadir servicios, Blaze/alertas ni costos. Previews automáticos siguen deshabilitados y la guarda Preview→Production permanece activa.
- **Documentos e Impresión Core V1:** trabajo independiente y local en `codex/documents-printing-core-v1`, basado en el `main` anterior. Se comparte `BusinessDocument` v1, resolución de identidad/branding, PDF de recibos y `PrintEngineService`; se conectaron recibos de Hamburger, Comercio Rápido, Restaurante con salón y Nightclub, preservando el payload y los cálculos existentes de Distribución. Billing valida capacidades documentales por plantilla; los perfiles legacy conservan su funcionamiento. Informe: `docs/DOCUMENTS-PRINTING-CORE-V1.md`.
- **Validación local de Documentos/Impresión:** pruebas focales, pruebas de capacidades comerciales, build Functions, build aislado de demos, typecheck y regresiones de las plantillas se ejecutan en el worktree de la rama nueva. El host solo tiene Node `24.13.0`, no Node 22; no se usó Production para pruebas. No se creó Preview ni se tocó Encomiendas de Gemini.
- **Limitaciones abiertas antes de considerar impresión certificada:** no se probó hardware físico; actualmente están registrados adaptadores de diálogo web, Android Bluetooth SPP y Android Network TCP; RawBT y USB directo no quedan certificados. Los datos de sucursal en varias experiencias siguen limitados al modelo `main`/principal. El control de entitlements de la impresión local organiza la UI/servicio cliente, no es una frontera antifraude contra manipulación local. Reports Core sigue siendo el siguiente bloque.
- **Compatibilidad histórica:** los checkpoints anteriores se conservan debajo; no se reescribió el historial de Distribución, Comercio, Encomiendas ni Gemini.

## Billing Core manual y activación Hamburger/Retail — checkpoint local (28/10/2026)

- Se conserva la entrega independiente `codex/billing-core-manual-v1`, commit `f25204809419f790b4f38a25baba96f371a25dfc`, basada en `origin/main` `734aa372f8a2f2153ac203bf6fc33892367b8f52`. Su flujo de cobro manual, contratos, pagos conciliados, renovación y activación asistida se documenta en `docs/BILLING-CORE-MANUAL-V1.md`; sus pruebas de emulador reportaron 11 aserciones de Billing y 11 de alta asistida, junto con 77 comprobaciones Platform Security. No se integró ni publicó.
- La segunda entrega está aislada en `codex/hamburger-retail-billing-activation`, basada localmente en el mismo commit de Billing Core. Hamburger usa la experiencia canónica `RestaurantApp` con su propia identidad `hamburger_shop`; Retail añade `QuickRetailExperience` y operaciones de servidor específicas. El alta pública autónoma sigue bloqueada fuera de emuladores; los productos se exponen a Platform para alta asistida solo porque su backend ya está implementado. Esto no activa planes, pagos, suscripciones ni entitlements.
- Retail valida tenant/plantilla, miembro activo, permisos y sucursal en servidor; productos/precios, inventario en unidades base, ventas/pagos declarativos, turnos, movimientos y cierres se escriben transaccionalmente con idempotencia y auditoría. Rules conserva las denegaciones de escrituras cliente. Se requiere el índice compuesto `retailSales(branchId ASC, createdAt DESC)` del archivo `firebase/firestore.indexes.json` cuando se autorice el futuro despliegue; no se publicó.
- Firebase Auth/Firestore/Functions Emulator aislado (`demo-pachax-platform`, puertos propios) y Chrome local autenticado comprobaron creación de producto, ingreso de inventario, apertura de turno, venta, comprobante imprimible, reportes y dimensiones 1440×900 y 390×844 sin desbordamiento. Las suites Retail tenant (11), alta asistida (13) y Platform Security (77) pasaron. Typecheck, build Functions/Rules, build:emulator y ESLint focal pasaron. El build conserva avisos existentes de chunks mayores a 500 kB. No se probó impresora térmica, escáner físico ni cámara.
- No se utilizó Firebase Production ni se escribieron datos reales; tampoco hubo push, Preview, merge o despliegue. `origin/main` se confirmó en `734aa372f8a2f2153ac203bf6fc33892367b8f52`. Las dos ramas continúan locales y deben revisarse/publicarse por separado. Para un piloto Retail aún se requiere autorización de release (Functions, índice, UI), configuración asistida del tenant y su contrato/precio/soporte; las altas y usuarios QA de esta prueba solo existieron en emuladores.
## PACHAX Encomiendas + Edición Sindicato — Comprobación focal final: devolución por transferencia, anulación vs egreso en conciliación y argumentos válidos de caja (29/10/2026)

- **Rama exclusiva de trabajo:** `gemini/encomiendas-sindicato-demo`. Sin fusiones ni alteraciones en `main`, `cambios-dario`, otras plantillas ni landing comercial.
- **Ajustes y verificaciones finales implementadas:**
  1. **Aportes cobrados en efectivo y devueltos por transferencia bancaria:**
     - En `demoParcelController.ts`, `revertDuePayment` detecta el medio real de la devolución (`effectivePaymentMethod = 'transfer'`). El movimiento se crea con `paymentMethod: 'transfer'` y marca `isPhysicalCashOut: false`.
     - Ni el turno de caja activo ni `calculateFinancialSummary` descuentan egresos físicos de gaveta (`totalCashOut` no se altera y `expectedCash` conserva los fondos físicos cobrados originalmente), reduciendo al mismo tiempo los ingresos reconocidos a 0 para el balance operativo. Comprobado en la prueba 20 de `tests/parcelDomain.test.ts`.
  2. **Diferenciación estricta en conciliación de movimientos (`reconcilePendingMovements`):**
     - Al incorporar movimientos pendientes fuera de turno al turno abierto, se distingue la anulación documental (`documentary_void`) de la devolución efectiva (`refund`).
     - Una anulación documental nunca se computa como egreso físico (`totalCashOut` no se incrementa y `expectedCash` no se reduce erróneamente). Solo los reembolsos reales con salida de efectivo (`isPhysicalCashOut`) descuentan la gaveta física. Comprobado en la prueba 21 de `tests/parcelDomain.test.ts`.
  3. **Corrección de firma y argumentos en `openCashShift`:**
     - En las pruebas 15 y 19 de `tests/parcelDomain.test.ts`, se corrigió la invocación de `openCashShift` retirando el argumento `branchId` incompatible con la firma del método `(initialCash: number, operatorName?: string)`.
     - Se añadió validación defensiva en `openCashShift` para garantizar que `initialCash` sea numérico finito (`safeInitial`), y se añadieron aserciones explícitas sobre `initialCash` y `expectedCash` en las pruebas de caja.
- **Verificación y calidad:**
  - Pruebas unitarias de dominio y aislamiento: 36/36 PASS (`tests/parcelDomain.test.ts` con 21 pruebas integrales, `tests/parcelStudioIsolation.test.ts`, `tests/publicTemplates.test.ts`, `tests/adminStudioReadiness.test.ts`).
  - Chequeo de tipos estricto (`npm run typecheck` / `tsc -b`): PASS (0 errores).
  - Análisis estático de código (`npx eslint`): PASS (0 errores, 0 advertencias).
  - Compilación de producción (`npm run build`): PASS (bundle y demos aisladas generadas exitosamente).

## PACHAX Encomiendas + Edición Sindicato — Corrección focal: entregas a terceros, anulación vs reversión de cuotas, multianualidad, conciliación de caja y reportes (28/10/2026)

- **Rama exclusiva de trabajo:** `gemini/encomiendas-sindicato-demo`. Sin fusiones ni alteraciones en `main`, `cambios-dario`, otras plantillas ni landing comercial.
- **Correcciones focales implementadas:**
  1. **Validación estricta de entregas a terceros (`validateParcelDelivery` y `deliverShipment`):**
     - En `parcelEngine.ts` y `demoParcelController.ts`, se exige de manera imperativa justificación documentada (`authorizedChangeReason`) cuando quien recibe la encomienda no es el titular (`recipientRelationship !== 'titular'`). Si no se provee o consta solo de espacios en blanco, el motor y el controlador rechazan la entrega arrojando un error bloqueante antes de transicionar el estado.
     - Pruebas directas contra el controlador validan que terceros sin autorización sean rechazados y con respaldo notarial o justificación válida sean entregados y auditados en `delivery` e historial.
  2. **Anulación documental vs Reversión con devolución y consistencia en Resultado Operativo:**
     - En `revertDuePayment`, `demoParcelController` y `calculateFinancialSummary`, se distingue con precisión contable la anulación documental (`documentary_void`, corrección de error tipográfico sin flujo físico de dinero) frente a la devolución efectiva (`refund`, salida física de efectivo por ventanilla o transferencia).
     - Ambos tipos descuentan el ingreso de cuotas reconocido de los ingresos brutos en `calculateFinancialSummary` para evitar duplicación o ingresos fantasma en el `netOperatingBalance`.
     - La anulación documental ajusta la cobranza sin registrar falsos egresos de gaveta (`totalCashOut`), mientras que la devolución efectiva en efectivo registra el egreso auditable (`totalCashOut`), logrando paridad contable y matemática perfecta comprobada en tests numéricos unitarios.
     - En la interfaz de cuotas sindicales (`SyndicateDuesView.tsx`), se integró el modal interactivo de historial y anulación/reversión de recibos para que supervisores y cajeros puedan ejecutar ambas operaciones con motivo obligatorio.
  3. **Períodos multianuales sin restricciones de año fijo:**
     - `SyndicateDuesView.tsx` sustituye los períodos fijos 2026 por selectores dinámicos de año (año actual, previo y siguientes como 2027, 2028+) y mes (1 a 12), con cálculo automático del último día para `dueDate`.
     - Permite ver «Todos los períodos» consolidados o filtrar rápidamente mediante chips/pills sobre períodos con cuotas existentes, habilitando la generación de cuotas futuras o pasadas sin restricciones.
  4. **Conciliación activa de caja (`CashShiftModal.tsx` & `DemoParcelController`):**
     - Se implementó un flujo visual y operativo completo de revisión y conciliación de movimientos `pending_reconciliation`.
     - Se visualiza el listado de operaciones sin turno con detalles de guía/recibo, método de pago, monto y fecha.
     - El supervisor selecciona los movimientos a incorporar, ingresa su nombre y notas de auditoría, y los incorpora al turno activo abierto.
     - Se rechaza estrictamente la asignación a turnos cerrados (`status !== 'open'`), y cada movimiento conciliado queda registrado con `reconciledAt`, `reconciledBy` y `reconciledShiftId`.
  5. **Conservación de categorías auténticas y recaudación efectiva en reportes:**
     - En `demoParcelController.ts`, `registerUnionExpense` preserva la categoría auténtica del egreso (`combustible_mantenimiento`, `alquiler`, `energia_electrica`, etc.) en el `CashMovement`.
     - En `ParcelReportsView.tsx`, se mapean los nombres legibles de todas las categorías de egresos tanto en la tabla como en el PDF descargable.
     - En el reporte de mensualidades sindicales, la columna y total de cobranzas consideran los pagos efectivos realizados dentro del rango de fechas (`payment.date`), diferenciándose claramente del saldo de deuda del período de la cuota (`due.balance`).
- **Verificación y calidad:**
  - Pruebas unitarias de dominio y aislamiento: 34/34 PASS (`tests/parcelDomain.test.ts` con 19 pruebas integrales, `tests/parcelStudioIsolation.test.ts`, `tests/publicTemplates.test.ts`, `tests/adminStudioReadiness.test.ts`).
  - Chequeo de tipos estricto (`npm run typecheck` / `tsc -b`): PASS (0 errores).
  - Análisis estático de código (`npx eslint`): PASS (0 errores, 0 advertencias).
  - Compilación de producción (`npm run build`): PASS (bundle y demos aisladas generadas exitosamente).

## PACHAX Encomiendas + Edición Sindicato — Estabilización integral de tarifas, caja cerrada, cuotas, aislamiento y reportes (28/10/2026)

- **Rama de trabajo exclusiva:** `gemini/encomiendas-sindicato-demo`. Ninguna modificación a `main`, `cambios-dario`, otras plantillas ni landing pública.
- **Correcciones funcionales implementadas:**
  1. **Tarifas y cobros dinámicos:** En `calculateParcelPricing`, `NewParcelModal` y `demoParcelController`, todos los parámetros de cobro (tarifa base, kilos libres, recargo por exceso de peso y entrega a domicilio) se obtienen dinámicamente de `ParcelTariffConfig`. Se eliminó el uso de `||` para preservar tarifas legítimas en cero (`0`). Idéntico motor de cálculo rige la vista y el controlador.
  2. **Caja y conciliación sin pérdida de operaciones:** Toda cobranza o egreso genera un `CashMovement` financiero trazable. En ausencia de turno abierto de caja, las operaciones se registran con `shiftId: 'pending_reconciliation'`, preservando la trazabilidad en efectivo, QR y transferencias bancarias sin bloqueos ficticios ni pérdida de información contable.
  3. **Mensualidades sindicales y protección contra sobrepagos:** `applyDuePayment` rechaza estrictamente cobros mayores al saldo pendiente (`amount > due.balance`). Se incorporó el procedimiento de reversión `revertDuePayment` con restitución de saldos, registro de motivo y movimiento de reversión. Las cuotas respetan la configuración individual del socio (incluso cuota `0` para socios honorarios/exonerados).
  4. **Aislamiento estricto de perfiles:** Conmutar al perfil estándar purga listas sindicales (socios, cuotas, personal, egresos). Invocar métodos exclusivos del sindicato en perfil estándar arroja error explícito bloqueante.
  5. **Declaración jurada y control de entregas:** La declaración de sustancias prohibidas requiere aceptación explícita (inicia desmarcada). Se valida la identidad del receptor, parentesco/relación y motivo de cambio autorizado si no es titular. Se bloquean entregas duplicadas sobre encomiendas en estado terminal. Los números de guía, recibos y manifiestos utilizan el año en curso dinámico.
  6. **Reportes y Resultado Operativo:** Botón de impresión aislado mediante iframe temporal del PDF sin imprimir la interfaz de Studio. Filtros de rango de fechas (`startDate`, `endDate`) aplicados de forma coherente a tablas, resúmenes y descargas PDF. Denominación consolidada como «Resultado Operativo & Resumen Financiero» con estricta desduplicación de egresos a trabajadores.
- **Verificación y calidad:**
  - Pruebas unitarias y de aislamiento: 29/29 PASS (`tests/parcelDomain.test.ts`, `tests/parcelStudioIsolation.test.ts`, `tests/publicTemplates.test.ts`, `tests/adminStudioReadiness.test.ts`).
  - Verificación estricta de tipos TypeScript: `tsc -b` PASS (0 errores).
  - Análisis estático de código: ESLint PASS (0 errores, 0 advertencias).
  - Compilación de producción: `npm run build` PASS (0 errores).
  - Verificación real en navegador con compilación de producción: confirmación de bloqueo fail-closed para accesos anónimos a Studio. Captura y actualización de 11 evidencias de QA visual en `docs/parcel-qa-evidence/` (escritorio, tablet y móvil).

## PACHAX Encomiendas + Edición Sindicato — Demo interna Studio, configuración dinámica y auditoría de verificación (28/10/2026)

- **Rama aislada:** `gemini/encomiendas-sindicato-demo`, sincronizada e integrada con `origin/main` actualizado (commit `734aa37`, PR #6 de Codex). Ninguna modificación a `main`, `cambios-dario` ni ramas ajenas.
- **Plantilla canónica única con dos perfiles:**
  - **Perfil A (Estándar):** Gestión integral de encomiendas y paquetería (guías con QR `ENC-2026-XXXXX`, remitentes, destinatarios, contenido declarado obligatorio, avisos de sustancias peligrosas, tarifas automáticas por peso y cálculo de contraentrega COD), manifiestos de despacho agrupados (`MAN-2026-XXXX`), entregas con verificación de identidad, captura interactiva de firma digital en canvas HTML5 con incrustación en PDF y descarga de constancia, arqueo/apertura/cierre de turnos de caja, reportes operativos e impresión en tickets térmicos de 80mm y documentos A4 mediante jsPDF.
  - **Perfil B (Sindicato):** Extensión administrativa sobre la misma base canónica para empresas de transporte organizadas como sindicato. Directorio de socios afiliados, cuotas sindicales mensuales con generación idempotente y pagos parciales con recibos numerados (`REC-2026-XXXXX`), gestión de trabajadores (sueldos, viáticos y anticipos), registro de nuevo personal y control de egresos sindicales operativos (alquileres, servicios, combustible) con estricta desduplicación frente a pagos a personal en el balance financiero consolidado.
- **Configuración dinámica y parametrización operativa (`ParcelConfigView`):**
  - Administración de agencias y destinos (añadir agencias con ciudad, departamento, dirección, teléfono y código; habilitar/deshabilitar).
  - Tarifario flexible: tarifa base, kilos libres, recargo por kilo adicional y flete a domicilio.
  - Identidad institucional dinámica: razón social, nombre comercial, NIT, teléfono y dirección reflejados en tiempo real en los comprobantes y reportes generados.
  - Registro de personal del sindicato: altas con CI, rol, modalidad de pago acordada y tarifa base.
- **Aislamiento y seguridad estricta:**
  - Cero exposición pública: `PUBLIC_TEMPLATES` en `src/core/publicTemplates.ts` mantiene exactamente sus 5 plantillas públicas canónicas. La landing, catálogo comercial, carrusel y formulario de registro (`register.html`) no sufren ninguna alteración.
  - Registro exclusivo interno en PACHAX Studio: visible únicamente desde el entorno de administración interna mediante la tarjeta con distintivo `Interno Admin`.
  - Protección fail-closed: `ParcelDemo.tsx` bloquea el acceso en producción a cualquier usuario no autenticado como Platform Operator.
  - Control reactivo aislado en frontend: `DemoParcelController` persiste en `sessionStorage` local (clave `pachax:parcel-studio:`) sin mutaciones remotas, llamadas a Cloud Functions ni dependencias de Firebase Firestore.
- **Arquitectura de Escritorio Offline:** Documentada en detalle en `docs/ENCOMIENDAS-OFFLINE-DESKTOP-ARCHITECTURE.md` evaluando Tauri v2 (Rust + WebView2) frente a Electron, esquema relacional SQLite en modo WAL, spooler directo de Windows y comunicación ESC/POS cruda por USB/COM para impresión térmica sin latencias, arquitectura LAN de contingencia para múltiples ventanillas sin internet y estrategia de copias de seguridad ante cortes eléctricos en terminales.
- **Verificación y calidad:**
  - 22 pruebas unitarias y de aislamiento ejecutadas con éxito (`tests/parcelDomain.test.ts`, `tests/parcelStudioIsolation.test.ts`, `tests/publicTemplates.test.ts`, `tests/adminStudioReadiness.test.ts`).
  - Pruebas de rutas de demostración libres (`npm run test:free-demo-routes`): 2/2 PASS.
  - Chequeo estricto del compilador TypeScript (`npm run typecheck` / `tsc -b`): 0 errores.
  - Compilación de producción (`npm run build`): 0 errores (`dist` generado con éxito).
  - Análisis estático ESLint en módulos parcel: 0 errores, 0 advertencias.
- **Auditoría funcional y QA visual:**
  - 9 capturas de alta resolución documentadas en `docs/parcel-qa-evidence/` verificando el tablero en escritorio, registro de encomiendas, manifiestos de despacho, entrega con firma en canvas, administración de socios y cuotas, personal y egresos, configuración de agencias/tarifas, y adaptabilidad responsive en tablet y móvil.



## Catálogo público: fichas operativas y opción editorial a medida — hotfix preparado (28/10/2026)

- Sobre `origin/main` `a1e7b698177cb6b6d77f5452719a21054aab1215`, se corrigió el seed para crear únicamente documentos ausentes dentro de una transacción; las ediciones concurrentes del Owner/Admin prevalecen. La llamada sigue requiriendo Platform Owner/Admin y deja planes y extras en borrador.
- Admin ahora incluye las seis fichas oficiales: restaurante con salón, distribución, Nightclub, Restaurante Rápido/Hamburger, Comercio/Retail y Solución a medida. El gateway público proyecta `custom` únicamente como ficha editorial publicada, sin demo, precio de implementación, planes ni disponibilidad de contratación; el resto de plantillas sigue sujeto a `status: published` y el whitelist técnico.
- Se añadieron pruebas de concurrencia/no sobrescritura/roles del seed y proyección segura del catálogo. En Firestore Emulator: catálogo init 8/8 aserciones PASS; seed autorizado concurrente PASS; Admin readiness 5/5; Platform security 29/29; typecheck, build de Functions, build de Rules, build:emulator, ESLint focal y diff-check PASS. El build normal requiere la configuración Firebase de producción/staging que no existe en este worktree, y falló por esas seis variables ausentes; no se copiaron credenciales.
- **Production todavía no se escribió.** La pestaña visible de `https://pachax-app.vercel.app/admin` está en el login. Para sembrar las fichas se necesita que el propietario autentique allí una sesión Platform Owner/Admin y confirmar visualmente el panel; no se usará Admin SDK ni otro acceso alternativo. Firestore Rules tampoco se desplegaron en este checkpoint.

## Hotfix catálogo comercial — inicialización atómica y recuperación segura (28/10/2026)

- Rama aislada `hotfix/commercial-catalog-meta`, basada en `origin/main` `3fe016b43438dc0366c4f8232c6ab12ba4754437`; no se alteraron los worktrees de `cambios-dario`, Gemini ni el C1 previo.
- `getPublicCommercialCatalog` crea `publicCommercialCatalogMeta` y `publicCommercialCatalog` juntos en la misma transacción (`revision: 0`). Si solo existe el snapshot de primera inicialización (`revision: 0` con catálogo estructurado), reconstruye el contenido desde las fuentes `published` y fija ambos documentos en `revision: 1`. Revisiones desfasadas, valores malformados u otros estados incompletos siguen rechazándose con `unavailable`.
- La reconstrucción administrativa del snapshot sincroniza también meta/snapshot transaccionalmente y valida revisiones. No borra datos administrativos ni expone borradores.
- Pruebas focales con Node 22 y Firestore Emulator aislado aprobaron inicialización concurrente, lecturas sucesivas, reparación parcial concurrente, publicación/despublicación y rechazo sin mutación de inconsistencias no reparables. `test:platform-security` pasó 76 comprobaciones con un secreto ficticio local del emulador; el formulario sigue cerrado fuera de emuladores. Builds `build:functions-core` y `build:rules` y ESLint de archivos focales pasaron.
- Release autorizado: commit `1c80664e88e55b32b68f57be7abb0ff5779e8f75` integrado por fast-forward en `main`; Vercel `pachax-app` quedó READY para ese SHA. Se desplegó únicamente `publicCommercialGateway` y quedó ACTIVE en Cloud Run revision `publiccommercialgateway-00002-juw` (Node 22, `southamerica-west1`). `tenantGateway`, `platformGateway`, App Check, Secret Manager e IAM no se modificaron.
- Un navegador Chrome visible realizó una consulta a `getCatalog`: Cloud Logging confirmó App Check `VALID`, POST HTTP 200 y acceso correcto al secreto (el handler leyó `.value()` antes de servir). La llamada reparó el estado incompleto de Production: meta y snapshot quedaron ambos en revisión 1. Las fuentes publicadas consultadas actualmente tienen cero plantillas, planes y extras; el estado público vacío corresponde a esa configuración y no se sustituyeron borradores por contenido ficticio. La recepción comercial sigue cerrada por el gate de servidor y no se crearon solicitudes, cuentas ni empresas.
- Firestore Rules no se publicaron. La automatización de Chrome se interrumpió por una restricción del controlador después de esa única consulta, así que no se pudieron completar las consultas consecutivas ni verificar Admin/login desde la sesión real. Antes de Rules se debe repetir `getCatalog` varias veces en Chrome normal y confirmar 200; luego respaldar el ruleset activo y desplegar exclusivamente Firestore Rules. Storage Rules siguen intactas.

## Cierre comercial C1 y primer piloto — checkpoint vigente (27/10/2026)

- **Cierre temporal de altas públicas preparado localmente:** `/register` presenta una salida de implementación asistida antes de inicializar Auth o crear usuarios; `/platform/onboarding` también se detiene antes de llamar al gateway. `tenantGateway` valida autenticación y después deniega en servidor `completeOnboarding` y `createTenant` fuera de emuladores. En emuladores aislados el alta continúa habilitada para QA. Esta protección no está desplegada: Production no cambia hasta publicar frontend y `tenantGateway`. El dominio transaccional de onboarding/creación permanece reutilizable para una futura acción asistida que exija autorización Platform explícita; no existe todavía ese endpoint.
- **Impacto deliberado:** login y tenants existentes continúan sin cambios, pero los dueños actuales tampoco pueden crear empresas adicionales por `createTenant`. El cierre de la UI impide que el flujo de PACHAX cree Auth antes del bloqueo tardío. Firebase Auth sigue permitiendo altas directas fuera de la interfaz; desactivar el proveedor de registro puede afectar login y no se hizo. El backend no crea tenant/perfil/link si se llama a los dos comandos cerrados en Production.
- Verificación focal del cierre: `npm run test:onboarding` (23 comprobaciones), `npm run test:platform-security` (73), pruebas de disponibilidad/rutas (30), typecheck, build de emulador, ESLint focal y `git diff --check` PASS. Firebase Emulators usó `demo-pachax-platform`; el archivo temporal de secreto fue un marcador local no secreto y se eliminó. Host Node 24.13.0 frente al runtime Functions declarado Node 22.
- Cambios locales de cierre: `functions/publicTenantCreation.cjs`, `functions/tenantEntrypoints.cjs`, `src/core/publicTemplates.ts`, `src/public/register/PublicRegisterView.tsx`, `src/platform/OnboardingWizard.tsx` y pruebas relacionadas. Se conserva el arreglo local de CTA del salón en `src/core/publicTemplates.ts`. No se modificaron archivos de Gemini/Dario, ni Rules, demos, Production, ramas remotas o Firebase remoto. No se hizo push/merge/deploy.
- PR #2 sigue abierta sobre `main`; SHA remoto verificado `63b6b066661134750dfae36a539a0ce6d5ce0e4a`, base remota `a2d821f549200463fc001afbb2a718ed48c8d724`. GitHub la marca mergeable/clean y Vercel Preview `READY`; la candidata continúa protegida. La Production vigente de `pachax-app` corresponde a `a2d821f549200463fc001afbb2a718ed48c8d724` y está `READY`. No se hizo push, merge, deploy, ni escritura en Firebase Production.
- Verificación Chrome de solo lectura confirmó que `/demo/restaurant?data=full` carga la experiencia interactiva de Restaurante con salón (Bistró Demo, sesión temporal y datos ficticios). La tarjeta y el Hero podían mostrar “Demo próximamente” porque el estado técnico era obsoleto y un `demoEnabled:false` estático lo anulaba. En esta rama, únicamente en el core compartido se corrigió la disponibilidad técnica y se añadieron pruebas; no se modificaron componentes de landing/tutoriales propiedad de Gemini. `status` comercial y `provisioningStatus` se mantienen separados. Validar con los tests focales antes de integrar; el arreglo es local y no está incluido en el Preview remoto.
- El checkpoint anterior identificó que `/register` y `/platform/onboarding` permitían altas públicas. El cierre local descrito arriba ya cubre ambas rutas frontend y el gateway servidor; está pendiente de revisión e integración y no altera Production.
- **Formulario comercial:** sigue NO-GO para visitantes reales mientras el aviso permanezca BORRADOR y `publicCommercialGateway`/Rules no estén desplegados. App Check/site key/secreto/presupuesto fueron reportados como configurados por el propietario, pero el runtime/permiso efectivo solo puede verificarse tras el despliegue autorizado. Nada de esto impide que las demos existentes sigan accesibles.
- Corrección focal local de CTA: `src/core/publicTemplates.ts` y pruebas relacionadas ahora reflejan la ruta de salón verificada; `npm run test:free-demo-routes` 1/1, `tests/adminPlatformSecurity.test.ts` 29/29, `npm run typecheck`, `npm run build:emulator`, ESLint focal y `git diff --check` pasaron. Ejecutado con Node 24.13.0 en esta máquina; el build conserva la advertencia de chunks grandes. La compilación regeneró el manifiesto de assets y se restauró esa salida generada; no cambian las demos.
- Chrome de solo lectura comprobó en Production que `/demo/restaurant?data=full` y `/demo/nightclub?data=full` renderizan la experiencia interactiva con datos de demostración. En este bloque no se realizó un clic automatizado sobre el carrusel de la landing; el test focal cubre el gate compartido que habilita ese botón/modal. No se usó Preview para escrituras.
- **Domicilio y privacidad:** el borrador ya identifica a Fabrizio Alejandro Salamanca Suarez, PACHAX, Cochabamba y `pachax.bo@gmail.com`; no publica dirección residencial. El DS 1793, art. 56(c), requiere informar identidad y domicilio del responsable; el Código Civil, art. 24, vincula el domicilio individual con residencia principal o actividad principal y art. 29 permite domicilio especial para un acto/derecho. Recomendación para asesoría boliviana: contratar o habilitar una dirección comercial física/no residencial, con autorización documental y recepción comprobable de correspondencia/notificaciones, y preguntar expresamente si puede declararse como domicilio especial de contacto del aviso. No presentarla como domicilio legal/residencial sin dictamen; no publicar el aviso ni recoger solicitudes hasta revisión jurídica.
- **Primera venta asistida recomendada:** Distribución es la candidata operativa más cercana: cuenta con el backend multiempresa, cierres/rutas e inventario desplegados y su certificación funcional ya fue declarada cerrada en el historial del proyecto. Esto no equivale a aprobación del cliente: antes del piloto deben aprobarse por escrito configuración/alcance, precio de implementación, mensualidad y extras; alta manual del tenant; responsable de soporte, cancelación y exportación/entrega de datos; y el gate de UX del propietario. Un navegador web basta si el cliente acepta el flujo; Android/Google Play no son requisito comercial.
- **Preparación de las cinco plantillas:** Restaurante Rápido/Hamburger: demo Full/Empty aislada y pública; provisión productiva permanece bloqueada. Restaurante con salón: demo pública funcional y QA de operaciones ya realizado, pero requiere revisión del propietario y confirmar el entorno del tenant piloto. Distribución: candidata prioritaria, sujeta al gate UX/contrato/soporte. Comercio/Retail: demo aislada funcional; no ofrecerlo como backend productivo certificado mientras provisión siga bloqueada y no se cierre su release de operaciones. Nightclub: backend funcional y demo directa; sus capacidades de operación multi-caja se probaron, pero no empezar piloto hasta gate UX con el propietario y decisión explícita sobre offline/múltiples terminales/periféricos.

### Gate obligatorio de revisión UX/UI del propietario (roadmap)

| Revisión | Alcance | Estado |
|---|---|---|
| 1 | Restaurante Rápido | Pendiente; revisión interactiva del propietario |
| 2 | Restaurante con salón | Pendiente; revisión interactiva del propietario |
| 3 | Distribución | Pendiente; revisión interactiva del propietario |
| 4 | Comercio / Venta rápida | Pendiente; revisión interactiva del propietario |
| 5 | Nightclub | Pendiente; revisión interactiva del propietario |
| 6 | Landing, login/registro, Admin y pantallas globales | Pendiente; revisión global del propietario |

Para cada plantilla registrar pantallas revisadas, comentarios y aprobación explícita en PC, tablet y móvil; Android se añade cuando exista dispositivo/paquete certificado. Pruebas automáticas no sustituyen esta aprobación. Cada plantilla debe pasar su revisión antes de declararla lista para un cliente piloto; el lanzamiento general requiere también la revisión global. Este gate registra trabajo futuro y no inicia rediseño.

### Arquitectura Web → Android

- El wrapper actual usa Capacitor y `applicationId`/`appId` `net.pachax.app`, con el mismo SDK Firebase Web dentro del WebView. Si el build nativo recibe exactamente la misma configuración de Firebase y conserva tenant/branch/UID, puede acceder a los mismos Auth, Functions y Firestore; Android no necesita una base duplicada. Eso queda como compatibilidad arquitectónica, no certificación: falta compilar/probar una build firmada, App Check móvil, recuperación/actualización, persistencia local/offline y sincronización tras cierre forzado. La cola local/offline y demos en almacenamiento local no deben convertirse en fuente de verdad de operaciones reales.
- Impresión web y periféricos Android son rutas distintas (diálogo del navegador frente a plugins/protocolo nativo). Impresoras, lectores, cámara, QR y operaciones offline multi-dispositivo no están certificados en equipo físico; no generar APK en este bloque.

### Release C1 — orden pendiente de autorización

1. Aprobar el aviso y domicilio con asesoría boliviana; decidir explícitamente si se mantiene la ruta existente `/register` abierta o si se bloquea el autoservicio.
2. Con autorización productiva, desplegar selectivamente `publicCommercialGateway` y `platformGateway`; comprobar la identidad runtime y acceso mínimo al secreto existente sin leer su valor.
3. Publicar frontend `pachax-app` desde una revisión aprobada y validar App Check y catálogo sin presentar importes draft.
4. Desplegar solo `firestore:rules` del ruleset revisado; nunca Storage Rules en este release.
5. Smoke anónimo controlado de catálogo/formulario, recepción en Admin y comprobación de que no crea tenant/pago/subscription/entitlement; limpiar solo el registro ficticio mediante procedimiento autorizado. Monitorear errores/consumo.
6. Rollback: capturar Ruleset/Deployment anteriores; si falla la integración, restaurar Rules antes del frontend cuando el nuevo frontend dependa de las Rules nuevas; las Functions pueden quedar inactivas si no se invocan. No iniciar el piloto pagado hasta acuerdo, tenant manual y gate UX de la plantilla seleccionada.

## C1.4 — candidata de publicación comercial desde main actual (26/10/2026)

- Rama local nueva `codex/commercial-launch-final`, creada desde `origin/main` `775867bb633f98420dd70fb74ce4d57f77eb9e8d`; incorpora selectivamente los diez commits de la candidata comercial mínima anterior. Los tres commits de main posteriores al SHA histórico `c927b45` (centro de aprendizaje/tutoriales de Restaurante) son ancestros de esta rama y se preservan. No se incorporaron ramas ni cambios de trabajo no publicado de Gemini o Darío. La candidata anterior queda intacta en su worktree. Sin push, Preview, merge ni despliegue.
- Vercel en lectura confirma proyecto `pachax-app`, equipo `team_dSUAcgsFrTlXwYciKdxiig1i`, dominio `pachax-app.vercel.app`; `VITE_FIREBASE_APPCHECK_SITE_KEY` existe con target Production. No se leyó ni registró su valor. No se pudo comprobar que coincida con la clave configurada en Firebase porque la consola/API de App Check no está accesible en esta sesión.
- Firebase CLI confirma proyecto `pachax-platform`, una Web App y que `PUBLIC_COMMERCIAL_RATE_LIMIT_SECRET` tiene versión `1` en estado ENABLED. El código de Functions liga el secreto solamente a `publicCommercialGateway`; el valor no se leyó. No se pudo verificar el proveedor Enterprise realmente registrado, enforcement App Check, IAM efectivo del secreto, cuenta de facturación ni presupuesto/alertas. `gcloud` no está instalado y el control de navegador no pudo determinar la URL de Chrome; no se modificó Firebase/Vercel/IAM/billing.
- Se conservó `ReCaptchaEnterpriseProvider` inicializado antes de Auth/Firestore cuando hay site key, con auto-refresh; la callable comercial es la única que exige App Check. El emulador no verifica tokens reales, por lo que queda pendiente un smoke de App Check después de confirmar la configuración remota. Para Enterprise, Firebase documenta hasta 10.000 assessments gratuitos al mes; por encima, la tarifa publicada del nivel Premium es $8 para 10.001–100.000 y $1/1.000 assessments adicionales. El costo depende del volumen agregado y la modalidad aplicable; alertas de presupuesto no son límite de gasto.
- El aviso continúa marcado BORRADOR, ahora identifica a Fabrizio Alejandro Salamanca Suarez como persona natural responsable, usa solo “Cochabamba, Bolivia” como domicilio de contacto y `pachax.bo@gmail.com` para derechos/privacidad. No se publicó dirección residencial. La identidad/formulación, base jurídica, proveedores/transferencias, plazos y contenido requieren aprobación legal del propietario antes de publicación. Retención propuesta: revisión de inactivas a 90 días, eliminación/anonimización de cerradas a 12 meses tras revisión y antispam a 30 días; no se habilitó TTL y no se promete borrado automático.
- La revisión del aviso se versiona como `public-commercial-2026-10-v4`; el formulario conserva consentimiento explícito no premarcado. La intención comercial no crea empresa, suscripción, pago ni entitlements.
- Verificación local con Node 22.23.4: `typecheck`, `build:functions-core`, `build:rules`, `build:emulator`, catálogo comercial, paletas 4/4, ESLint focal, `git diff --check`, Platform Security 72/72 PASS. Emulators Auth/Firestore/Functions usaron proyecto demo `demo-commercial-c1-4` y puertos aislados 19195/18785/18797; el secreto de prueba fue aleatorio, temporal y eliminado. `build:emulator` incluyó las cuatro demos sin cambiar sus rutas; el manifiesto local de demo se restauró a la versión de main. npm install reportó vulnerabilidades en dependencias (raíz: 12; Functions: 4), sin ejecutar auditoría/remediación general.
- Decisión: GO técnico local para candidata y NO-GO para publicar el formulario hasta confirmar el proveedor Enterprise y clave coincidente, la IAM del secreto, Blaze/plan y presupuesto/alertas, y aprobar legalmente el aviso y política de retención. No habilitar enforcement global, TTL, onboarding, Billing Core o entitlements.
- Informe y secuencia de publicación: `docs/CODEX-C1-COMMERCIAL-LAUNCH-CANDIDATE.md` (sección de este checkpoint).

## C1.4 final — preparación local de App Check y lanzamiento comercial (25/10/2026)

- Continuación aislada en `codex/commercial-launch-candidate`, desde la candidata `bd4178d0533d95fa5b53ade03cf03f3f924516cf`; `origin/main` permanece en `c927b45e7f7ad6347086b589970a10e21376d6a7`. No se tocó otro worktree ni se hizo push, Preview, merge o deploy.
- Firebase CLI confirma el proyecto `pachax-platform` y una Web App `1:107345443064:web:3a7d4cb80413f2776ce30d`. El CLI no expone el estado/proveedor de App Check; Cloud SDK no está instalado y no se pudo abrir la consola visual desde esta sesión. Proveedor, enforcement, API y Billing quedan sin verificar; no inferir que estén activos o inactivos.
- Vercel en modo lectura confirmó equipo `team_dSUAcgsFrTlXwYciKdxiig1i`, proyecto `pachax-app` (`prj_ZOFwAdoGWsLmENCq1o7GoIYb3MeR`) y dominio `pachax-app.vercel.app`. La variable `VITE_FIREBASE_APPCHECK_SITE_KEY` no aparece en ninguno de los targets; los valores de las variables existentes no se leyeron. No se modificó configuración.
- El diff de la candidata respecto a main incluye Rules Firestore necesarias para negar lectura directa del catálogo y acceso del cliente a intents/rate limits; `firebase.json` apunta a `firebase/firestore.rules`. No hay cambios de Storage Rules. Release selectivo requiere Functions `publicCommercialGateway` y `platformGateway`, frontend, y después `firestore:rules`; no desplegar `tenantGateway` salvo decisión de incluir su acción autenticada actualmente sin consumidor.
- `src/lib/firebase.ts`: opt-in local `VITE_FIREBASE_APPCHECK_DEBUG=true`, limitado a dev y project ID distinto de Production; no hay token escrito en código. En Emulator continúa desactivada la inicialización App Check. Enforcement de producción sigue acotado a `publicCommercialGateway`.
- Se actualizó `public/aviso-privacidad-solicitud-comercial.html` a borrador: marca PACHAX en formalización, responsable persona natural con placeholders reales, finalidades/datos/proveedores, canal de derechos, consentimiento explícito no premarcado y retención propuesta. Requiere aprobación legal; no activar TTL. Informe actualizado en `docs/CODEX-C1-COMMERCIAL-LAUNCH-CANDIDATE.md`.
- El cambio material del aviso cambió la versión de consentimiento server-side a `public-commercial-2026-10-v3`, con expectativa actualizada en la suite Platform Security.
- Sin cambios en Firebase remoto, App Check, Google Cloud, Secret Manager, Vercel, facturación, presupuesto, Functions, Rules, hosting ni datos. No se creó clave/secreto/alerta. No se realizó una evaluación App Check real.
- Con Node 22.23.4 obtenido por `npm exec --package=node@22`: typecheck, build:functions-core, build:rules, build:emulator, contrato comercial, ESLint focal, diff-check, Platform Security 72/72 y test de navegador de demos aprobaron. `npm run build` estándar falló antes del bundle por seis variables Firebase ausentes; no se recuperaron valores de Vercel. La prueba de navegador volvió a pasar cuatro URLs y cero solicitudes externas/Firebase desde las demos; el intento de catálogo de la landing apuntó solo a Emulator local detenido. No se verificó App Check real.
- Decisión: **NO-GO de lanzamiento** hasta confirmar proveedor/tier y costo, registrar clave score-based solo para dominios reales, configurar la site key solo en Vercel Production, crear el secreto aleatorio en Secret Manager con acceso a nivel de secreto, aprobar y completar datos legales, revisar presupuesto/alertas y ejecutar validación Runtime Node 22 con App Check real antes de la publicación autorizada. Demos libres, sin contratación/tenant/pagos/entitlements.

## Candidata mínima C1 — catálogo público y solicitudes comerciales (25/10/2026)

- Rama aislada `codex/commercial-launch-candidate`, creada desde `origin/main` `c927b45e7f7ad6347086b589970a10e21376d6a7`. Se incorporaron selectivamente Admin comercial, catálogo/solicitud C1 y seguridad C1.4; se excluyeron los demás commits acumulados de `codex/commercial-c1-4`, tutoriales de Distribución y worktrees de Gemini/Darío. La candidata conserva el diseño de `main` y las cuatro rutas de demos. No se hizo push, Preview, merge, despliegue ni escritura Firebase remota.
- El catálogo público usa snapshot versionado `platformConfig/publicCommercialCatalog` + meta revision. Una consulta caliente reduce la proyección máxima de 225 lecturas de catálogo a 2 (99,1%); contando el documento de cuota, el máximo baja de 226 a 3 (98,7%). Las mutaciones publicadas invalidan y reconstruyen el snapshot; divergencia de versiones falla cerrada y no sirve precios obsoletos. Demos y cambios de draft no reconstruyen catálogo publicado.
- `src/lib/firebase.ts` prepara App Check con `ReCaptchaEnterpriseProvider`; falta que el propietario registre la Web App/clave en Firebase y configure `VITE_FIREBASE_APPCHECK_SITE_KEY` en Production. Enforcement permanece limitado a `publicCommercialGateway`. `PUBLIC_COMMERCIAL_RATE_LIMIT_SECRET` no se creó y continúa ligado solo a esa callable. No se activó TTL.
- La landing lee precios/features de planes publicados desde Admin y no presenta tarifas placeholder si no hay catálogo autorizado. El formulario valida consentimiento y enlaza un aviso legal en borrador con campos de identidad/contacto por aprobar. No crea empresa, tenant, suscripción, pago ni entitlements.
- Cierre QA (25/10/2026), commit `4ed1996`: con Node 22.23.4, Emulators aislados en 18785/18795/18797, Chrome, typecheck/build Functions/Rules y guard Demos. 72/72 Platform Security; publicación/despublicación, catálogo, solicitud anónima, propuesta Admin y rechazos por rol PASS. Cuatro rutas demo en 1440×900 y 390×844 PASS, `connect-src 'none'`, cero tráfico externo/Firebase y cero errores de navegador. ESLint focal y diff-check PASS. Se corrigió el CTA de solicitud para funcionar incluso sin planes publicados. El snapshot baja catálogo caliente de 225 a 2 lecturas (total con cuota: 226 a 3). No se hizo Preview, push, deploy ni escritura remota. Decisión: GO técnico de candidata; NO-GO a abrir público hasta aprobar/terminar aviso legal, registrar App Check Enterprise, configurar la clave web, crear el secreto de rate-limit en Secret Manager y acordar retención/monitorización IP. Ver `docs/CODEX-C1-COMMERCIAL-LAUNCH-CANDIDATE.md` para secuencia y límites.

## Admin B1 + C1: núcleo comercial y solicitudes de contratación (25/10/2026)

- Rama de trabajo aislada `codex/commercial-core-c1`, basada en `origin/main` `c927b45e7f7ad6347086b589970a10e21376d6a7`. Se recuperó selectivamente Admin B1 desde `codex/admin-commercial-b1` (`841f80d`), sin integrar ramas completas ni editar landing, demos o tutoriales protegidos. No se hizo push, Preview, merge, despliegue o cambio en Firebase remoto.
- Admin conserva cinco identidades técnicas/comerciales independientes y cinco pestañas. Hamburger corresponde a `hamburger_shop` y queda separado de `restaurant_pos`; la compatibilidad histórica solo normaliza la referencia antigua `restaurant` al guardar Hamburger.
- Los catálogos de planes y extras inician como borradores. Publicar exige contenido/precio aprobado por Platform Owner, plantilla correcta y `technicalEntitlements` vacío. Semillas publicadas antiguas no se reemplazan automáticamente. La landing no usa precios estáticos ni LocalStorage como fallback público; la conexión visual a G2.4 queda pendiente de integración con Gemini.
- C1 agrega interés autenticado y propuestas en borrador con precio/versionado snapshot, autorización Functions, auditoría e idempotencia. No crea tenant, suscripción, pago ni entitlements. Hamburger y Retail continúan `coming_soon`; no se conectó `/register` ni se habilitó contratación.
- Verificación en emuladores aislados `demo-pachax-c1`: Functions core y Rules generadas, typecheck, build emulator, lint focal, contrato de catálogo, Admin unitario (29/29), seguridad Platform (61 comprobaciones) y onboarding (23) aprobados. No se hizo QA de navegador de la nueva sección de solicitudes. Node 24 del host difiere del runtime de Functions configurado (22), y el build conserva la advertencia de chunks grandes.
- Auditoría de Storage solo de código documentada en `docs/CODEX-C1-COMMERCIAL-CORE-ONBOARDING.md`: uploads de producto no coinciden con las Rules actuales; SVG de logos requiere sanitización/revisión. El bucket remoto no fue consultado ni modificado.
- Decisión: GO local para revisión del núcleo Admin/interés/propuesta; NO-GO para onboarding público, catálogo visual conectado, contratación, pagos o entitlements. Ver el informe de C1 para alcance, seguridad y dependencias.

## Candidata mínima: demos Hamburger y Retail en pachax-app (25/10/2026)

- Rama local `codex/demo-public-main-minimal`, creada directamente desde `origin/main` `3b67ffdfb8a01ee4e1b6740d16271d79158ac9e7`. Se conservan intactos los worktrees D5 e integración (`codex/demo-hosting-d5`, `codex/demo-app-integration`) y sus commits. No se hizo push, Preview, merge ni despliegue.
- Se portó solo el entrypoint de D5 para empaquetar Restaurante Rápido y Comercio bajo `/demo-isolated.html` y `/demo-assets/`, con guard de build, CSP `connect-src 'none'`, manifiesto de hashes y navegación de refresh. La dependencia funcional encontrada fue el aislamiento de almacenamiento/reinicio de Restaurante; no hizo falta importar componentes de los 64 commits acumulados.
- Las rutas de Vercel para `/demo/hamburger` y `/demo/retail` preceden el fallback `/demo/(.*)`. Las CTAs gratuitas de esos dos rubros ignoran únicamente el gate comercial/de demo publicada; `provisioningStatus` permanece `coming_soon` y el test confirma que no se habilita onboarding.
- `build:emulator`, typecheck, guard negativo Firebase, test focal de rutas, prueba de configuración y Chrome estático aprobaron. Chrome verificó las cuatro variantes Full/Empty en 390×844 y 1440×900, refresh, roles, reinicio, CTA desde landing, Studio/Admin/login/legacy demo, CSP, 404 de asset y cero tráfico Firebase desde las demos. La landing emitió tres conexiones rechazadas a Firebase Emulator apagado durante la condición catálogo no disponible; no hubo tráfico productivo. No se probó el caso de catálogo publicado con Firestore Emulator activo.
- ESLint focal queda limpio tras sustituir el destructuring vacío heredado en `HeroSection`. El build convencional de Vercel no se ejecutó: esta copia carece de seis variables Firebase; no se tomaron valores de Production. No desplegar el artefacto de `build:emulator`.
- Ver informe y evidencias en `docs/DEMO-APP-INTEGRATION-MINIMAL.md` y `docs/demo-app-integration-evidence/`. Siguiente paso es revisión y autorización explícita antes de publicar `pachax-app`; no se inicia Billing Core.

## Nightclub: estabilización integral de tutoriales (23/10/2026)

- Trabajo conservado en `feature/tutoriales-discoteca`, inicialmente sobre el mismo commit que `origin/main` (`958cbac52f6394467e75106fb6605eb4c84b674e`). Este checkpoint reemplaza la indicación anterior de que la Jarra de Coca-Cola estaba desactivada.
- El Enter físico valida los campos numéricos de Ron y Coca-Cola aunque ya tengan un valor; no envía el formulario. Los pasos de guardado esperan el resultado real y el plan activo no cambia de orden mientras aparecen registros de práctica. Al repetir, se localizan Ron, Coca-Cola y el producto por ID, sin reponer stock.
- Coca-Cola de 2 L ahora puede venderse como Jarra de 1000 ml con precio de práctica editable. La presentación y la receta de 150 ml usan la misma existencia física; se admiten también inventarios antiguos en ml sin crear otro stock. El pedido en barra se identifica por ID y el recorrido no lo abre de nuevo al reanudar.
- El panel de tutorial mide objetivo, diálogo y viewport, evita tapar los controles y mantiene encabezado y botones accesibles. Chrome cubre 1366×768, 1280×720, 1440×480 y 390×844. El recorrido de Administrador continúa por los módulos de operación y supervisión después de POS; el centro muestra guías por rol, pasos, duración orientativa y progreso separado por actor/entorno.
- Verificación actual: TypeScript y `build:emulator` aprobados; Nightclub 97/97, plataforma 195/195, tutorial 18/18 y recorrido Chrome completo aprobados, incluidos Mesero, Barra, Servicio, Inventario, Supervisor, Relacionador, Socio y Cajero con navegación física. Barra quedó en Listo, sin Entregado. La prueba de tema claro/oscuro pasó. ESLint focal de archivos nuevos y de inventario pasó; `NightclubExperience.tsx` conserva 17 errores anteriores. ESLint global conserva deuda existente. El build estándar requiere seis variables Firebase ausentes en esta copia; no se usaron credenciales de producción.
- Pendiente: validar en navegador con identidades individuales, además de la vista previa de roles en Demo, y los estados vacíos productivos. Las guías de tenant son informativas para operaciones sensibles; no existe un entorno de práctica productivo seguro. No afirmar que las guías sustituyen permisos del servidor.

## Nightclub: recorrido Administrador Inventario → Productos → POS (23/10/2026)

- Rama `feature/tutoriales-discoteca`; trabajo local anterior conservado. `origin/main` y HEAD compartían `958cbac52f6394467e75106fb6605eb4c84b674e` tras `git fetch --all --prune`. Sin commit, push, merge ni despliegue.
- El plan activo conserva su secuencia al aparecer Ron, Coca-Cola, producto o venta durante la práctica. Guardar Inventario/Productos y abrir pedido en barra avanzan solo tras confirmación real; el pedido asíncrono avanza una sola vez. Tras cada guardado se señala el registro visible, incluido el producto en Productos.
- El globo usa el espacio lateral disponible, limita su altura al viewport, mantiene los controles inferiores a la vista y vuelve a enfocar el objetivo cuando cambia la altura. El texto de comisión queda en UTF-8; los pasos explican costo por botella, la Jarra de 1 litro desactivada en esta práctica y la diferencia entre Inventario, Productos y Receta.
- Verificaciones: typecheck PASS; `build:emulator` PASS (advertencia de chunks grandes); Nightclub 96/96 PASS; plan de tutorial 16/16 PASS; Chrome headless con clics reales, guardados, producto visible y viewport de 480 px PASS; ESLint focal de tutorial, inventario y script PASS. `NightclubExperience.tsx` conserva 17 errores ESLint previos. Localhost `http://127.0.0.1:5190/demo/nightclub` respondió 200; verificar de nuevo al entregar.

## Tutorial de Inventario Nightclub: controles y visibilidad (23/10/2026)

- En `feature/tutoriales-discoteca`, se conserva el trabajo local existente. `origin/main` fue actualizado y comprobado en `958cbac52f6394467e75106fb6605eb4c84b674e`, igual a la base de la rama (0/0 antes de estos cambios).
- Los formularios Nightclub de inventario y productos usan un control numérico que conserva texto temporal (incluido vacío) durante la edición y aplica límites/precisión al perder foco. Se aplicó también a cantidades de receta, capacidad de mesas y personas de reservas; no se alteró la lógica de inventario.
- El spotlight dentro de un diálogo oscurece solo el exterior; resalta el control con borde ámbar y mantiene la tarjeta fuera del formulario, con disposición compacta cuando falta espacio. La opción Botella resalta casilla y etiqueta juntas.
- Las instrucciones ahora explican costo por botella de Ron y costo por ml de Coca-Cola conforme a la normalización existente. Chrome headless recorrió la práctica: borrar cero, escribir 10, contenido 750 ml, costo Bs 80, receta 50/150 ml, guardar y enviar una ronda Demo sin pago; no encontró duplicados.
- Validación: `build:emulator` PASS (con advertencia preexistente de bundles grandes); `test:nightclub` 95/95 PASS; Chrome headless tutorial PASS; ESLint focal PASS excepto `NightclubZones.tsx`, que conserva una advertencia/error previo de `_mode` sin uso (el lint con esa regla excluida también pasa); `git diff --check` PASS. Localhost en `http://127.0.0.1:5190/demo/nightclub` debe verificarse antes de entregar. Sin commit, push, merge ni despliegue.

## Hotfix onboarding y paletas (22/10/2026)

- Rama `codex/onboarding-palette-hotfix`, creada desde el `origin/main` productivo `cfa24975c097de26d020ea972df0f1bb75bd14fc`. Se centralizaron las cuatro paletas y Esmeralda & Ámbar cambió a `#0F766E`; la vista previa elige foreground WCAG AA para primario y acento. Configuración de identidad ofrece las mismas paletas y conserva los colores históricos hasta una selección explícita.
- Los emuladores comprobaron las cuatro paletas en onboarding inicial y `createTenant`, rechazo de la paleta antigua `#0D9488` sin tenant parcial, y reintento de la misma cuenta/requestId con `#0F766E` sin duplicados. Mensajes de error se traducen a indicaciones seguras y comprensibles.
- Validación local: prueba de contraste, onboarding emulado (23 comprobaciones), typecheck, build, ESLint focal y `git diff --check` PASS. No se modificaron Functions ni Rules funcionales; `build:rules` solo tocó terminaciones de línea del archivo generado y se restauró. Commit inicial `4ee9174` en `codex/onboarding-palette-hotfix`; Preview `pachax-7lxco2ogz-pachaxbo-8256s-projects.vercel.app` Ready para ese SHA. No se desplegó Firebase ni Production. La cuenta QA de Distribución existente se recuperará después de aprobar y publicar este hotfix en Production.

## Distribution 5C — identidad de ejecución dedicada (21/10/2026)

- En `codex/distribution-universal-5b`, los triggers `processTenantOperation`, `refreshTenantCredit` e `initializeTenantCredit` quedan configurados para usar `distribution-ops-runtime@pachax-platform.iam.gserviceaccount.com` en `southamerica-west1`. `tenantGateway`, Platform, Nightclub, Restaurante y demás plantillas conservan su identidad y configuración.
- La prueba focal inspecciona los endpoints reales exportados por Firebase Functions y exige la cuenta dedicada en los tres triggers, la región Santiago y que `tenantGateway` conserve su identidad actual. En producción aún no se creó la cuenta ni se modificó IAM; queda pendiente la autorización del release. IAM previsto para la identidad de runtime: `roles/datastore.user` en `pachax-platform`; `iam.serviceAccounts.actAs` se limita al principal de despliegue sobre esta cuenta, y el agente administrado de Eventarc debe conservar los permisos de invocación requeridos.
- Sin deployment ni datos de producción. El cambio se publica únicamente en la rama de revisión para generar Preview y revisar antes de solicitar, en una sola autorización, el release y el smoke QA productivo.

## Distribución 5B — catálogo universal y perfiles por rubro (21/10/2026, rama de revisión)

- Rama `codex/distribution-universal-5b`, creada desde 5A `981e479cc0223321b1949f8fc30e51b7da4bc1d3`; `origin/main` comprobado en `c7d0b41b22a1870a96e993859b891b6eb91550e4` antes de empezar.
- Añadido perfil tenant-local de Distribución (alimentos, bebidas, limpieza, ferretería, farmacia, mascotas, papelería, repuestos y mixto) en `distSettings/catalog`, sin cambiar `businessType`. Owner/admin gestionan rubro y categorías; pueden agregar, renombrar, desactivar y reactivar sin borrar productos. Cambiar rubro conserva las categorías previas y existencias.
- El formulario universal permite categoría, SKU, presentación, unidad de venta comercial, contenido numérico por presentación con dimensión, costo, precio, mínimo y foto. El nombre comercial de unidad queda snapshot en ventas nuevas, recibos y exportes.
- Seguridad de Settings se limita a miembros activos del tenant Distribution; lectura a trabajadores y escritura de catálogo a Owner/Admin. Producto mantiene unidad transaccional heredada (kg/unidad/paquete), restringida e inmutable con stock por las reglas existentes. Una botella, caja o bolsa se trata como SKU separado. Contenido/peso aproximado no convierte inventario.
- Demo usa ejemplos ficticios por rubro bajo acción expresa y conserva el estado previamente guardado. No importa catálogo de San José.
- Pruebas focales de catálogo y emulator Rules añadidas; `test:distribution` 59/59 y reportes pasan. Typecheck/build y regresiones completas, lint focal, push y Vercel Preview aún pendientes al escribir este checkpoint. Firebase productivo y `main` no se modificaron.
- Pendiente conocido frente al objetivo amplio: la elección del rubro se realiza en Configuración de Productos después del onboarding existente, no dentro del alta de tenant. Tampoco hay conversión de masa/volumen/paquetes a unidad base; cada presentación debe ser SKU separado hasta implementar una operación de conversión completa.

## Distribution 5A — recuperación para primer release backend (21/10/2026)

- Rama `codex/distribution-san-jose-parity`, base revisada `origin/main` `c7d0b41b22a1870a96e993859b891b6eb91550e4`, HEAD inicial `7b448041839fd98442728c63b0faf87aa9adad0e`. Infraestructura Firebase productiva consultada en modo lectura: proyecto `pachax-platform`, Firestore `(default)` en `southamerica-west1`; no hay Functions Gen1, Eventarc triggers ni procesadores Distribution desplegados. Cloud Functions Gen2 y Cloud Run solo contienen `platformGateway` y `tenantGateway` en `southamerica-west1`, ACTIVE/Ready; el listado completo confirma que los tres triggers Distribution están ausentes.
- El inventario agregado encontró 7 tenants, todos `restaurant_pos`, 0 `route_distribution`, 0 documentos en el collection group `distOperations` y 0 en `distAdministrativeDays`; incluye paths huérfanos porque la consulta fue collection-group. No hay operaciones históricas pendientes ni cierres Distribution que reconciliar, tampoco un procesador alternativo (sin Functions legacy ni Eventarc).
- Se agregó un freno de emergencia para intake: Rules permiten crear operaciones si falta `distOperationControl/intake` o `accepting == true`, y deniegan nuevas creaciones si `accepting == false`. El cliente no puede escribir el control. Operaciones ya encoladas no se borran ni rechazan y el trigger sigue procesándolas; esta pausa detiene admisión, no es un interruptor de procesamiento. Para usarla hacen falta Rules desplegadas y una escritura privilegiada del documento. Se agregó prueba de emulador y script `test:distribution-operation-pause`.
- El trigger nuevo no dispone de revisión previa para rollback. La recuperación es forward-fix desde el commit fuente identificado; las transacciones/idempotencia evitan duplicar una operación confirmada, y `retry:true` conserva reintentos de errores transitorios dentro de la ventana gestionada por Eventarc. En errores de negocio/datos, `processCommand` marca `rejected`; no clasificar el reset como pausa porque rechaza permanentemente. Pausar intake no detiene eventos ya aceptados ni restaura ventas: reconciliar esas operaciones requerirá autorización separada si aparecen.
- Cuenta de ejecución observada en los gateways existentes: service account default de Compute con `roles/editor`, demasiado amplia para aceptar como identidad del nuevo trigger. La nueva definición no fija service account y por tanto heredará esa identidad si se despliega sin configurarla. No se cambió IAM. Antes del primer despliegue debe asignarse una identidad dedicada con permisos mínimos de Firestore; Eventarc debe poder invocarla mediante su service agent. Cloud Functions, Eventarc, Cloud Run, Firestore, Cloud Build y Artifact Registry APIs están habilitadas. Sin `gcloud`, se consultaron APIs autenticadas de Cloud Functions, Cloud Run, Eventarc, Firestore, Service Usage e IAM, sin imprimir tokens ni datos comerciales.
- Los tres event triggers declaran reintentos, máximo de 3 instancias y concurrencia 1 por instancia. El worker procesa transaccionalmente; duplicados se detienen si la operación ya no está `queued`, y las fallas de negocio quedan rechazadas con mensaje, mientras errores transitorios se reintentan. Gen2/Eventarc es al-menos-una-vez y la ventana de reintento es 24 h; operaciones que sigan pendientes después de esa ventana requieren reconciliación autorizada y repetible. El primer release no puede usar un rollback anterior; ante un bug se corrige hacia adelante.
- Validación local: trigger definitions cargan en Functions Emulator; tenant isolation 72/72; pausa Rules 5/5; recuperación procesador/cierre/idempotencia 4/4; suite server operations 119/119; Distribution domain 59/59; typecheck, build y ESLint focal PASS; `git diff --check` PASS. El build Vite mantiene su advertencia de bundles mayores a 500 KB. Vercel Preview de la rama quedó Ready y está protegido por SSO.
- No se desplegó Firebase, no se escribieron datos productivos, no se modificó San José ni `main`; no hay tenant QA. Autorizaciones productivas pendientes y separadas: (1) desplegar únicamente las Functions/Rules listadas en el plan final con IAM de ejecución corregido; (2) crear tenant, usuarios y operaciones QA para el smoke financiero.

## Reconciliación final Nightclub con main actualizado (21/10/2026)

- La rama `integrate/nightclub-release-final` parte de `origin/main` `abf2936e8c65565bcf7aaa22ecde4cacf4379d9c`. Se portaron los commits de asignación de cajas `3589027` y aislamiento de lectura `bcc93d1`; el commit de backend `settlePendingRound` ya estaba en main, así que solo se aplicó el delta de guards, contrato, interfaz productiva y pruebas desde la rama revisada.
- Se conservaron los cambios de Restaurante de main: `firebase/legacy.rules`, sectores/mesas, `tableId`, repositorio, operaciones y `RestaurantApp`. `build:rules` reconstruyó las Rules desde sus fuentes; el archivo generado contiene las reglas de Restaurant, Platform, Distribution y el alcance financiero por `cashboxIds`.
- Liquidar una ronda pendiente requiere el permiso canónico de ventas y la autorización Nightclub de Caja; Mesero sin permiso de Caja queda rechazado. Se comprueban saldo suficiente, cobros previos, caja/turno vigente e inventario sin consumir. La operación mantiene una sola implementación backend y consume FIFO junto al pago de forma transaccional e idempotente.
- Verificación en emuladores: first-run 15 checks; pedidos Nightclub 15 escenarios; aislamiento de lectura 7/7; liquidación pendiente PASS incluyendo permiso de Mesero, FIFO, idempotencia, concurrencia y bloqueo de doble cobro. También aprobaron Platform Security, tenant core 72, Platform, Restaurant 59, Restaurant backend, Distribution 55, Nightclub 94, Cash 4 y Reports. Typecheck y build aprobaron.
- ESLint focal en 15 archivos marca 177 incidencias heredadas; ninguna está en líneas añadidas o modificadas de TypeScript/TSX. Firebase solo se probó en `demo-pachax-platform` y emuladores; no se desplegó Firebase ni se modificó main. Pendientes: commit final de la rama, push y Preview Vercel.

## Asignación de cajas Nightclub por miembro (20/10/2026, rama de revisión)

- Rama `nightclub-member-cashbox-assignments`, basada en `origin/main` `a66e5adc24d1033f91dc0d13d5da87afc94a3f86`. `createMember` y `updateMember` aceptan asignaciones únicamente para Nocturna y owner/admin con `users.manage`; el servidor valida IDs únicos, cajas activas, tenant y sucursales antes de crear Auth y dentro de la transacción. `cashboxIds` omitido conserva acceso legacy, `[]` niega todas las cajas y `null` elimina explícitamente la restricción durante una actualización. Las cajas actuales se vuelven a autorizar contra la membresía fresca en cada operación, incluso si existe un operatorContext antiguo.
- Administración → Usuarios conserva `cashboxIds` al leer y editar, muestra “Todas las cajas”, cajas seleccionadas por nombre o “Ninguna caja”, y envía cambios al `tenantGateway`. No se cambiaron Rules ni se desplegó Firebase.
- Emulador Nightclub: cubre creación, actualización, quitar restricción, caja ausente/inactiva/otra sucursal/otro tenant, cashier y supervisor parcial no autorizados, cashier inactivo, rechazo de caja 2 desde contexto obsoleto sin cobro/movimiento, apertura de caja 2 denegada y pago legítimo en caja 1. La prueba de lectura directa confirma que Rules aún permiten a un cashier restringido consultar `nightclubAccounts` y `nightclubPayments` de caja 2 dentro de su sucursal por rol+sucursal; pendiente decidir aislamiento financiero de lectura.
- Verificaciones: onboarding first-run 15/15; Platform Security 40/40; aislamiento tenant 72/72; Nightclub backend (suite orders 15, con ciclo multi-caja previo aprobado); Nightclub 92/92; Platform 192/192; Restaurant 59/59; Restaurant backend 57/57; Distribution 55/55; Cash 4/4; Reports PASS; typecheck y build PASS; `git diff --check` PASS. ESLint focal mantiene las mismas 147 incidencias previas, sin errores nuevos. No se desplegaron Functions ni Rules.
- Hallazgo abierto: el test de lectura directa confirma que un cashier limitado a Caja 1 puede leer `nightclubAccounts` y `nightclubPayments` de Caja 2 si están en la misma sucursal. Las Rules autorizan esas lecturas por rol+sucursal y no consultan `cashboxIds`; no se alteraron Rules.
- Cierre de tarea: publicar exclusivamente esta rama y verificar Preview Vercel. Sin merge a `main` ni deploy de producción.

## Estados e historial de lounges de Relacionadores (08/10/2026, trabajo local sin commit)

- Las reservas pendientes tienen una acción directa “Marcar como pagado”. El comando de dominio verifica rol, estado y conflictos de mesa/fecha; guarda fecha/hora y actor del controlador en la misma lista de cambios y auditoría. Repetir la acción sobre un registro pagado no añade entradas. No se registra cobro ni se modifica Caja, POS, Zonas o mesas.
- La edición/cancelación existente conserva el motivo obligatorio. “Ver historial de cambios” muestra creación y transiciones posteriores con usuario, hora, estado anterior/nuevo, campos modificados y motivo si existe; reconstruye los cambios antiguos desde sus snapshots sin migrar ni duplicar registros.
- Verificaciones: Relacionadores 13/13, Nightclub 71/71, Restaurante 46/46, Plataforma 47/47; navegador en escritorio/móvil; typecheck, ESLint focal y build de emulador aprobados. Build productivo bloqueado por las seis variables Firebase ausentes; lint global mantiene 263 errores y 9 advertencias preexistentes. Persistencia de Relacionadores sigue limitada a demo/Studio hasta implementar el backend tenant. Sin commit ni push.

## Reserva de mesa por fecha en Relacionadores (08/10/2026, trabajo local sin commit)

- El formulario Vender / reservar lounge ahora exige solo Fecha de reserva (calendario), zona y mesa reales; no depende de que existan jornadas. El selector muestra todas las mesas de la zona libres para esa fecha, incluidas mesas fuera de Lounge. Cambiar fecha o zona limpia la mesa elegida. Para hoy, el selector también respeta las ocupaciones y reservas operativas vigentes, que carecen de fecha futura.
- El comando de guardado vuelve a validar mesa, zona y fecha, y bloquea una reserva o venta no cancelada del mismo espacio y día en cualquier relacionador. Fechas distintas son independientes; cancelar libera el espacio. Las correcciones guardan motivo, fecha anterior y nueva fecha. Ventas antiguas sin reservationDate usan su eventDate histórica, siguen bloqueando su fecha y se pueden corregir sin perder su jornada histórica. No se tocaron Zonas/Mesas, cuentas, POS, Caja ni Barra.
- Verificaciones: dominio 11/11 del módulo Relacionadores, Nightclub 69/69, Restaurante 46/46 y Plataforma 47/47; navegador local en escritorio y móvil (fecha sin jornadas, zona/mesa, cambio de fecha, modal, guardado, corrección e historial); typecheck, ESLint focal y build de emulador aprobados. El build productivo sigue bloqueado por seis variables Firebase ausentes; lint global mantiene 263 errores y 9 advertencias preexistentes. Persistencia del módulo sigue limitada a demo/Studio porque falta el backend operacional tenant. Sin commit ni push.

## Corrección del formulario Vender / reservar lounge (08/10/2026, trabajo local sin commit)

- Se corrigió la lista de jornadas del modal: usa promoterEvents existentes, muestra también las jornadas cerradas con su estado y explica cuando no hay jornadas o todas están cerradas. La demo inicia deliberadamente sin jornadas; no se creó ninguna automáticamente.
- El modal permite elegir cualquier zona real y luego únicamente mesas reales de esa zona disponibles para la jornada. El selector y el comando de guardado excluyen mesas con cuenta activa, ocupadas, reservadas operativamente o con reserva comercial no cancelada para esa jornada. Al corregir un registro se mantiene visible su mesa actual. No se cambió Zonas/Mesas ni su ocupación.
- Clic fuera, X y Escape cierran únicamente el modal de lounge; clic dentro no cierra. Los cambios sin guardar requieren confirmación. Se conserva la validación de duplicados en la lógica, independiente del selector.
- Verificaciones: pruebas focales de jornada vacía/cerrada, zonas y mesas existentes, indisponibilidad operativa/comercial y ausencia de efectos sobre Zonas/Caja; navegador local de selectores dependientes y cierre seguro del modal. Nocturna 68/68, Restaurante 46/46, Plataforma 47/47, typecheck, ESLint focal y build de emulador aprobados. Build productivo bloqueado por seis variables Firebase ausentes; lint global conserva 263 errores preexistentes y 9 advertencias. Sin commit ni push.

## Venta y reserva comercial de lounges en Relacionadores (08/10/2026, trabajo local sin commit)

- cambios-dario permaneció alineada con origin/main 38e56c8; se conservaron todos los cambios locales anteriores. La ficha permite reservar o vender un espacio real de la zona Lounge para una jornada existente, con cliente registrado opcional, precio acordado y estado reservado, pagado o cancelado. El comando valida IDs de jornada, espacio y cliente, precio en centavos, rol, duplicados por operación y doble reserva del mismo lounge/jornada. Las correcciones exigen motivo y conservan snapshot previo y auditoría.
- Ranking y ficha muestran por separado entradas pagadas, lounges pagados, valor de entradas, valor de lounges y valor total vendido, filtrados por jornada, fin de semana, mes o histórico. Podio discreto #1/#2/#3 sin emojis y orden por entradas, lounges o valor total. Reservas, pendientes, cancelaciones y duplicados no suman. “Valor vendido” no implica ingreso confirmado en Caja.
- No se modifican ocupación de Zonas, cuentas, POS, Barra, Caja ni Inventario; los registros comerciales no generan cobros. Se mantienen dos relacionadores ficticios demo y ningún lounge inventado. La persistencia continúa en demo/Studio; producción Nightclub carece de repositorio operacional y permisos de este módulo.
- Verificaciones: prueba de dominio de reserva, pago, cancelación, doble reserva, correcciones, IDs, filtros, deduplicación y no alteración de datos operativos; navegador local de formulario, historial, podio, reinicio demo y móvil. Nocturna 67/67, Restaurante 46/46 y Plataforma 47/47; typecheck, ESLint focal y build de emulador aprobados. Build productivo bloqueado por seis variables Firebase ausentes en esta máquina. Lint global conserva 263 errores preexistentes y 9 advertencias. Sin commit ni push.

## Jornadas y podio de Relacionadores Nightclub (08/10/2026, trabajo local sin commit)

- Al inicio cambios-dario y origin/main estaban alineados en 38e56c8; se conservó íntegro el trabajo local anterior de Relacionadores. Se añadieron jornadas con ID estable, nombre, fecha y estado. Las ventas nuevas pueden asociarse a la jornada seleccionada; las anteriores conservan su fecha y nombre históricos sin recibir una jornada inventada. La edición de una jornada actualiza sus ventas vinculadas por ID y queda auditada.
- Ranking por jornada, fin de semana, mes o histórico con podio de tres puestos, resto ordenado por entradas pagadas o recaudación. Se excluyen pendientes, anuladas y operaciones con ID duplicado. El filtro de jornadas permite consultar explícitamente ventas anteriores sin asignación. Buscar y Limpiar filtros funcionan en Directorio y Ranking; los inactivos se muestran por defecto para no ocultar fichas.
- La ficha cierra al cambiar de pestaña y separa datos personales, métricas, ventas y consumos; el encabezado y acciones permanecen visibles al desplazarse. Solo se definió un contrato opcional para futura asignación de entradas, disponibilidad y rendición, sin mover cupos, deuda, cobros ni Caja.
- Verificaciones: Nocturna 65/65, Restaurante 46/46, Plataforma 47/47, typecheck, ESLint focal y build de emulador aprobados. Navegador local: creación de jornada, venta pagada vinculada, podio, cambio de pestaña, reinicio demo a dos registros y navegación móvil sin desborde. Build productivo bloqueado por seis variables Firebase ausentes; lint global conserva 263 errores existentes y 9 advertencias. Persistencia de Relacionadores sigue limitada a demo/Studio: producción Nightclub carece del repositorio y permisos operacionales. Sin commit ni push.

## Relacionadores Nightclub en demo y Studio (08/10/2026, trabajo local sin commit)

- La rama cambios-dario comenzó limpia y alineada con origin/main 7cf2ff0. Durante la tarea origin/main avanzó a 38e56c8; se respaldó el trabajo local en un stash recuperable, se integró por fast-forward y se restauró el contenido resolviendo los solapamientos sin perder las nuevas funciones de comisiones, pago rápido y cocina. Se añadió Relacionadores a la experiencia canónica Nocturna y al menú para Administración y Caja, con búsqueda y paginación de 20 fichas.
- Administración crea, edita, desactiva y elimina fichas sin movimientos; las fichas con ventas o consumos solo pueden desactivarse para preservar trazabilidad. El cumpleaños es fecha de calendario opcional. Caja puede registrar y corregir ventas de entradas; cada corrección exige motivo, conserva el valor anterior y queda auditada. Las ventas pendientes o anuladas no suman al ranking. Los consumos administrativos separan cortesías asignadas de compras propias y no modifican Caja, ventas operativas ni inventario.
- Ranking por evento, fin de semana (viernes a domingo), mes e histórico, con búsqueda y orden por entradas, recaudación o nombre. La ficha muestra datos, ventas, posiciones, consumos por período e historial. El dataset completo demo incorpora solamente dos relacionadores ficticios; el dataset vacío no incorpora ninguno. Se corrigió Restablecer demo para limpiar también la clave pública de Nocturna sin tocar otros proyectos.
- Persistencia actual: controlador local de demo/Studio, con migración no destructiva de snapshots antiguos. Producción Nightclub sigue fail-closed porque la experiencia tenant todavía carece de repositorio operacional conectado; no se sembraron datos ficticios ni se habilitó escritura productiva de relacionadores. Para activar este módulo en producción faltan gateway, comandos servidor, Rules y pruebas de aislamiento dedicadas.
- Verificaciones: pruebas de dominio de creación manual del tercero, edición, desactivación, eliminación segura, ventas pendientes/pagadas/anuladas, correcciones, duplicados, filtros, 90 fichas efímeras de prueba, consumos y roles. Prueba headless local en escritorio y móvil: 2 fichas iniciales, crear tercera, restablecer a 2, modal, ranking y navegación móvil sin desbordamiento. Build de emulador, typecheck, ESLint focal, Nightclub 63/63, Restaurante 46/46 y Plataforma 47/47 aprobados tras integrar main. El build productivo local requiere seis variables Firebase ausentes; lint global presenta 263 errores preexistentes y 10 advertencias. Sin commit, push ni despliegue.


## Integración de cambios de Darío con main (08/10/2026)

- En cambios-dario se preservó en commit local el trabajo de clientes, incidentes, cumpleaños, fidelización y asociación de cliente por ronda. Se integró origin/main 2cf5655 sin descartar la plantilla Hamburguesería ni los cambios pagados de producto en Nightclub.
- Los cuatro conflictos se resolvieron conservando el flujo canónico Barra → Listo → Servicio → Entregado, la atribución por pedido y la operación de cambio pagado. Un cambio de producto conserva el cliente de la ronda; cobros adicionales y devoluciones en efectivo ajustan su consumo y ranking sin inflarlos.
- Verificaciones: Nightclub 56/56, Plataforma 47/47, Restaurante 44/44, aislamiento multiempresa y Rules 46/46, typecheck, ESLint focal, build de Rules y build de emulador aprobados. El build productivo requiere seis variables Firebase ausentes de esta máquina. Lint global conserva 263 errores preexistentes y 10 advertencias.
- Limitación previa: Clientes e incidentes Nightclub persisten en demo/Studio; no existe aún adaptador productivo ni comando de servidor para esas operaciones, y la escritura directa Firestore permanece denegada. La comprobación visual interactiva del modal no se repitió en esta integración.

## Modal de Clientes y responsable de incidentes Nightclub (07/10/2026, trabajo local sin commit)

- La ficha de Clientes conserva título y botón X en un encabezado fijo dentro del modal; solo el contenido desplaza. El modal queda por encima de la barra y navegación. La barra Nightclub mide la altura de la barra pública para ajustar sticky y evitar solapamientos en Clientes/Fidelización.
- Se eliminó el selector de personal ficticio como responsable. El comando de incidentes ignora cualquier responsable incluido en el formulario y toma UID/nombre visible de la identidad de sesión entregada por el controlador. En demo, sin identidad real, guarda responsable sin UID y muestra Usuario demo; los incidentes anteriores sin nombre verificable se etiquetan como tales.
- Nightclub 53/53, Platform 47/47, typecheck, ESLint focal y build de emulador aprobados. Build productivo bloqueado por seis variables Firebase ausentes. La verificación visual interactiva no pudo ejecutarse porque el navegador automatizado no arrancó; start-dario.ps1 impide abrir localhost mientras origin/main siga sin integrar. El fetch final avanzó origin/main a 2cf5655 (cuatro commits por delante de HEAD), con solapamiento en archivos Nightclub; no se hizo merge ni commit. Los cambios locales permanecen y no hubo commit ni push.
## Convivencia, incidentes y fidelización Nightclub (07/10/2026, trabajo local sin commit)

- En cambios-dario se preservó el trabajo local y se actualizó la referencia de origin/main a 4b69750. La rama aún diverge 2 commits de main; integrar sin commit dejaría un merge inconcluso, por lo que se mantiene pendiente.
- Clientes muestra estado manual Verde/Amarillo/Rojo y ficha con consumo vinculado efectivamente pagado, visitas verificables, cumpleaños e incidentes para Administración. Los incidentes se crean, editan y eliminan con confirmación y auditoría; el estado nunca cambia automáticamente. Fidelización filtra ranking por mes/año, marca frecuentes desde 3 visitas verificables y muestra cumpleaños del mes/próximos 30 días.
- Demo/Studio persisten incidentes en el controlador local. La ruta Firestore separada nightclubCustomerIncidents solo permite lectura administrativa del tenant y sucursal; escritura de cliente denegada. Falta un comando servidor y adaptador productivo de Clientes, por lo que no se debe registrar información real sensible en la demo ni considerar completa la persistencia productiva.
- Pruebas: Nightclub 53/53, Platform 47/47, aislamiento multiempresa y Rules 46/46, typecheck, ESLint focal y build de emulador aprobados. Build productivo bloqueado por seis variables Firebase ausentes; lint global conserva 263 errores ajenos al cambio. Sin commit, push ni despliegue.
## Cumpleaños opcional en Clientes Nightclub (07/10/2026, trabajo local sin commit)

- En cambios-dario, origin/main 16daabf estaba integrado al implementar; el fetch final detectó 4b69750, aún sin integrar porque diverge y esta tarea prohíbe commits. Se conservó el trabajo local previo. Clientes permite registrar, editar, quitar y consultar una fecha de cumpleaños opcional.
- El modelo guarda birthday como texto de calendario YYYY-MM-DD validado, sin conversiones horarias. La clave MM-DD queda disponible para consultas futuras; no se añadieron fidelización ni notificaciones.
- Pruebas: Nightclub 50/50, Platform 47/47, typecheck, ESLint focal y build de emulador aprobados. Build productivo bloqueado por seis variables Firebase ausentes. La persistencia productiva Nightclub sigue pendiente del adaptador tenant preexistente; demo/Studio usa el controlador canónico con almacenamiento local.

## Cliente por ronda/pedido en POS Nightclub (07/10/2026, trabajo local sin commit)

- Rama `cambios-dario` con `origin/main` `16daabf` integrado y árbol inicialmente limpio. No se hizo commit ni push en esta tarea.
- POS permite buscar clientes registrados por nombre o teléfono, registrar uno rápidamente y elegir explícitamente «Sin cliente asociado» para cada ronda de Mesa o pedido en Barra. La selección se reinicia tras enviar, sin heredar el cliente de la cuenta o de la ronda anterior.
- Cada ronda guarda `customerId` y nombre histórico; cada pago confirmado guarda asignaciones por ronda en centavos, incluidas cuotas parciales y porciones anónimas. Clientes suma solo pagos vigentes, no rondas impagas ni canceladas. Reintentos con el mismo ID pero cliente/destino diferente se rechazan.
- Cuentas e Historial muestran el cliente de cada ronda; Historial detalla la distribución de cada pago. Permanecen intactos envío, cobro posterior, Barra, Servicio, inventario y cortesías.
- Pruebas: Nightclub 46/46 (Mesa con dos clientes y anónimo, Barra, abonos, cancelación, persistencia y reintento), Platform 47/47, typecheck y build de emulador aprobados. Build productivo bloqueado por seis variables Firebase ausentes. La experiencia productiva Nightclub continúa fail-closed sin adaptador tenant; este cambio se verificó en el controlador canónico de demo/Studio.

## Integración semántica de cambios de Darío sobre main canónico (07/10/2026)

- `cambios-dario` integra `origin/main` `16daabf` sin reemplazar el flujo canónico de ronda cargada a cuenta, cobro posterior y pagos parciales. Se conserva el trabajo local de cierre de turno con sobrante e historial de cierres.
- Barra avanza `pending → preparing → ready`; Servicio (`waiter`/`service`) confirma `ready → delivered`. Owner/Admin mantienen la supervisión ya permitida. El rol `bar` no puede entregar ni en la vista ni en el controlador local ni en el comando tenant. Los productos `Directo` no entran en la cola de Barra.
- Después de integrar: Nightclub 43/43, Platform 47/47, Restaurant 44/44, prueba transaccional Nightclub contra emuladores `demo-pachax-platform`, typecheck y build de emulador aprobados. El build productivo local requiere seis variables Firebase no configuradas; lint global mantiene errores ajenos a este cambio. Sin despliegue a Firebase.

## Cierres de turno con sobrante e historial Nightclub (07/10/2026)

- Sobre `cambios-dario` con `origin/main` integrado, Caja sigue impidiendo cerrar ante un faltante y ahora permite cerrar con caja cuadrada o sobrante. El sobrante se guarda como diferencia de arqueo, sin sumar ventas, entradas ni ganancia; el cálculo de efectivo esperado permanece intacto.
- Cada cierre local conserva usuario, apertura/cierre, fondo, esperado, contado, diferencia, estado y resumen de ventas, entradas y salidas. El comando tenant guarda el mismo resumen dentro de la transacción. Historial añade la pestaña «Cierres de turno», con detalle, filtros de fechas/cajero/estado y orden por cierre reciente; las pestañas existentes permanecen.
- Pruebas de dominio Nightclub 39/39 y prueba transaccional directa contra emuladores activos `demo-pachax-platform` aprobadas. `npm run typecheck` y build de emulador aprobados. La invocación de `emulators:exec` no pudo iniciar una segunda suite porque los puertos ya estaban ocupados por el servidor local; se ejecutó el script sobre esos emuladores activos. El build productivo requiere seis variables Firebase aún no configuradas y el lint global conserva errores ajenos a este cambio. Sin despliegue.

## Arqueo y cierre de turno Nightclub (07/10/2026, trabajo local sin commit)

- En `cambios-dario`, sincronizada por avance directo con `origin/main` `1da75a1`, Caja permite cerrar únicamente si el efectivo contado coincide con el esperado en centavos. La pantalla muestra esperado, contado, diferencia y faltante/sobrante; un campo vacío o inválido mantiene deshabilitado el cierre.
- `closeNightclubShift` recalcula el esperado antes de cerrar y rechaza diferencias sin cambiar turno ni auditoría. El comando tenant `closeShift` calcula el efectivo esperado desde el fondo y los movimientos de efectivo del turno dentro de la transacción y aplica la misma restricción. No se alteraron ventas, movimientos, apertura ni otros módulos.
- Pruebas Nightclub 37/37, prueba transaccional `nightclubOrders` en emuladores `demo-pachax-platform`, build de emulador, sintaxis backend y ESLint focal aprobados. El build de producción se detiene por seis variables Firebase aún no configuradas; lint global conserva errores existentes ajenos al cambio.
## Checkpoint: Integración final de Codex, Colaboradores y QA de Producción (07/10/2026)

- **Rama**: `main`, integrada desde `integrate/final-studio-team-20261007` con merge commit semántico. Se preservaron intactas las ramas remotas de colaboradores (`fix/admin-studio-production-readiness` y `cambios-dario`).
- **Integración semántica de colaboradores**:
  - **Codex**: Arquitectura de comanda desacoplada del pago en Nightclub (`sendNightclubRound` con autorización de cargo en cuenta, preparación y entrega en barra sin pago forzado previo, solicitud de cuenta mediante `requestNightclubBill`, pagos parciales múltiples acumulados en `account.payments`, actualización de Caja y liberación automática de mesa solo con saldo Bs 0 y rondas entregadas). Aislamiento de almacenamiento de Restaurant Studio con prefijo `pachax:restaurant-studio:` respecto a la demo pública `pachax:restaurant-demo:`. Estabilidad de Studio con iframe persistente y sincronización bidireccional por `PACHAX_STUDIO_SYNC`.
  - **Darío**: Capacidad de botellas en litros (`L`, factor 1000 ml) y mililitros, validación de precios de venta en inventario de botellas, desglose de costos por unidad de presentación (`/unidad`, `/botella`, `/L`), desglose claro en resumen de Caja con tarjetas independientes para ventas en efectivo, QR y tarjeta.
  - **Resolución de conflictos**: `src/modules/nightclub/views/NightclubCash.tsx` unificó el modal `NightclubAccountPayment` y la lista de cuentas por cobrar de Codex con las tarjetas y subtítulos claros de métodos de pago de Darío, sin descartar líneas operativas de ningún colaborador.
- **QA Integral Automatizado y Manual**:
  - `tests/nightclubFullFlowQA.test.ts`: Flujo completo validado de punta a punta:
    1. Dataset Vacío -> Configuración (WE ON THE NIGHT QA, Zonas, Mesas VIP1, Cerveza Bs 25 Barra, Agua Bs 12 Directo).
    2. Apertura de Turno con fondo Bs 200.
    3. Reserva VIP1 (Cliente Demo, 4 personas).
    4. Confirmación de llegada y apertura automática de cuenta en Mesa VIP1.
    5. POS: Envío de ronda (2 Cervezas + 1 Agua = Bs 62) sin exigir pago previo.
    6. Barra: Recepción exclusiva de ítems de barra (2 Cervezas); el Agua va por entrega Directa.
    7. Descuento exacto de inventario (Cervezas: 50 -> 48; Agua: 30 -> 29).
    8. Barra avanza: Pendiente -> Preparando -> Listo; Servicio marca Entregado.
    9. Cuentas: Solicitud de cuenta (`bill_requested`).
    10. Caja: Pago parcial en efectivo de Bs 40 (recibido Bs 50, cambio Bs 10, saldo restante Bs 22). Idempotencia probada sin dobles cobros.
    11. Caja: Segundo pago por QR de Bs 22 (saldo exacto Bs 0).
    12. Cierre automático de cuenta y liberación de Mesa VIP1 a estado disponible.
    13. Trazabilidad completa en Historial de cuenta.
    14. Reportes de Caja y Rentabilidad: Venta total registrada exactamente en Bs 62 (ni Bs 102 ni Bs 124), efectivo esperado Bs 240 (200 fondo + 40 ventas), ventas QR Bs 22.
    15. Protección fail-closed contra cobros sobre cuentas cerradas.
  - Browser QA (`scripts/test-admin-studio-browser.mjs`): Probado en 390×844, 768×1024, 1366×768 y 1920×1080. Conmutación de los 5 roles en Nightclub Empty sin parpadeos, recargas de iframe ni salida del modo fullscreen.
- **Firebase Security & Rules Audit**:
  - Reglas de Firestore (`scripts/build-rules.mjs` -> `firebase/firestore.rules`) y Cloud Storage (`firebase/storage.rules`) auditadas.
  - Aislamiento multi-tenant estricto comprobado, denegación por defecto fail-closed, claims requeridos para platformOperators, colecciones borrador invisibles para clientes públicos, Storage denegado por defecto.
  - Reglas existentes validadas al 100% (30/30 en `test:platform-security`, 42/42 en `test:tenant-core`). No se requirieron cambios en reglas, por lo que NO se realiza despliegue a Firebase conforme a los criterios de seguridad.
- **Suites de Pruebas Ejecutadas**:
  - `npm run typecheck`: 0 errores (`tsc -b`).
  - `npm run build`: Éxito total en 4.79s (`dist/` generado y validado).
  - `npm run test:nightclub`: 36/36 tests aprobados.
  - `npm run test:restaurant`: 44/44 tests aprobados.
  - `npm run test:platform`: 47/47 tests aprobados (incluyendo QA de ciclo de vida e idempotencia).
  - `npm run test:platform-security`: 30/30 comprobaciones en emuladores aprobadas.
- **Veredicto**: APTO PARA PRESENTACIÓN.

## Checkpoint: QA final de Studio y Nightclub, integración bloqueada (07/10/2026)

- **Rama**: `fix/admin-studio-production-readiness`, base `origin/main` `1da75a18904dcaea52556eb7ebb6c38718273d6b`. `main` no se modificó.
- **Studio**: Admin monta `StudioApp` directamente y conserva la protección fail-closed existente; `/studio` independiente mantiene su propia comprobación de acceso. El iframe canónico `/demo/{template}?embed=studio` tiene URL estable: los cambios de rol, branding y escenario se sincronizan por `PACHAX_STUDIO_SYNC`. El cambio de escenario requiere confirmación dentro de la app. Studio en Admin dispone del ancho completo; fullscreen incluye controles y modales de Studio.
- **Nightclub**: branding de Studio tiene precedencia sobre el dataset sandbox y la configuración interna devuelve sus cambios al panel externo. Eliminación de zona/mesa y devoluciones usan diálogos de la app. El POS muestra botones de pago y exige importe recibido para efectivo. Se agregó pago dividido en dos abonos para una ronda; ambos se registran juntos al cubrir el importe, con prueba de Bs 40 + Bs 22 = Bs 62, stock único y devolución de ambos registros.
- **Pruebas aprobadas**: typecheck, build, ESLint focal, `git diff --check`, Platform (46), Platform security (30), Restaurant (43), Distribution (55), Nightclub (33) y `test:admin-studio-browser` en 390×844, 768×1024, 1366×768 y 1920×1080. QA local confirmó roles sin recarga del iframe, identidad/zona/mesa persistentes, branding visible y botón de pago efectivo bloqueado sin importe recibido.
- **Bloqueos para main/Production**: Nightclub todavía requiere cobrar antes de enviar la ronda a Barra. El recorrido solicitado es enviar → preparar → cobrar, con abonos reflejados inmediatamente en la cuenta; el pago dividido actual solo registra los abonos al completar el total. El almacenamiento de Restaurant Studio aún comparte claves `pachax:restaurant-demo:*` con la demo pública y necesita aislamiento/reset verificado. No se verificó la permanencia de fullscreen con todas las operaciones ni el flujo completo autenticado en Preview/Production. No declarar apto para presentación ni integrar a `main` hasta resolver y probar estos puntos.

## Checkpoint: reparación de Admin y Studio para producción (07/10/2026)

- **Base y rama**: `origin/main` `1da75a1`, rama `fix/admin-studio-production-readiness`; no se modificó `main` durante la implementación.
- **Causas**: el entrypoint de Studio bloqueaba todo build productivo por una variable de entorno; la sincronización Admin sustituía plantillas oficiales por `[]` ante una colección vacía, y el formulario asumía que siempre existía una selección. Las métricas y empresas podían usar lecturas directas a Firestore tras un error de `platformGateway`, ocultando el fallo real.
- **Corrección**: Studio desplegado exige la misma autorización fail-closed de `/admin` (Firebase claims y `platformGateway`). Las plantillas oficiales permanecen visibles con overrides remotos; planes, extras y media muestran defaults administrativos cuando sus colecciones están vacías. En la web pública los planes y extras publicados siguen en `[]` ante snapshots vacíos. La inicialización comercial requiere confirmación, rol owner/admin y crea solo documentos faltantes mediante transacciones; precios de planes y extras quedan en draft, mientras la cotización a medida sin importe permanece publicada. Las mutaciones de planes dependen del gateway, sin fallback directo.
- **Studio**: las cuatro opciones y roles proceden de `PUBLIC_TEMPLATES` y `BusinessTemplateRegistry`. El simulador usa experiencias canónicas de `DemoRuntime`; Nightclub Studio separa su almacenamiento local del demo público y ofrece un dataset realmente nuevo sin zonas ni mesas, además del negocio completo. Nightclub permite configurar identidad, imágenes, colores, zonas, mesas, productos y turno con el controlador local. Hay acción Restablecer demo.
- **Verificaciones locales**: typecheck, build, `test:platform` (46), `test:nightclub` (32), `test:restaurant` (43), `test:distribution` (55) y `test:platform-security` (30) aprobados. `scripts/test-admin-studio-browser.mjs` revisó 390×844, 768×1024, 1366×768 y 1920×1080 sin blancos, excepciones ni overflow crítico; abrió Nightclub Empty → Configuración. ESLint focal y `git diff --check` aprobados. Pendiente QA autenticado de Admin y Studio en el despliegue productivo, y prueba de operación profunda de Nightclub tras despliegue.

## Checkpoint: Restauración de la vitrina pública y Coverflow (06/10/2026)

- **Rama de trabajo**: `cambios-dario`, actualizada por avance directo hasta `origin/main` `ad3539d` antes de modificar. `main` no fue editada.
- **Diagnóstico reproducido antes de la corrección**: en 1440×900 el carrusel cargaba cinco tarjetas, pero tras la consulta asíncrona a una colección pública `platformTemplates` vacía, `current.templates = []` eliminaba tanto las tarjetas como las cinco entradas del catálogo. Una caché local vacía hacía que en 390×844 y 430×932 ya no aparecieran desde el primer render. El contenedor conservaba dimensiones y visibilidad; no era un fallo de CSS. El cambio de `d7970b5` aplicó a plantillas el manejo de snapshot vacío requerido para evitar publicar precios borrador en planes y extras.
- **Corrección**: una consulta pública vacía de plantillas usa únicamente las cinco plantillas oficiales compiladas con `status: 'published'`. Los planes y extras siguen quedando vacíos cuando no tienen documentos publicados. El guardado de configuración genera una nueva referencia para notificar correctamente a React. El índice visual del Coverflow se normaliza frente a cambios en la lista. El área táctil usa `touch-action: pan-y` para permitir swipe horizontal sin bloquear el scroll vertical.
- **Prueba automatizada de navegador**: `npm run test:landing-browser` requiere el servidor local de `scripts/start-dario.ps1`; verifica 1440×900, 390×844 y 430×932, carga asíncrona, flechas, puntos, teclado, swipe táctil, catálogo, ausencia de desbordamiento, ausencia de planes y extras publicados, y recuperación de una caché antigua vacía. Capturas en `tmp/landing-regression-evidence/`.
- **Validación**: `npm run typecheck`, `npm run build`, `npm run test:platform` (41), `npm run test:restaurant` (43), `npm run test:distribution` (55) y 30 comprobaciones de `firebase/tests/platformSecurity.test.mjs` contra emuladores `demo-pachax-platform` aprobadas. ESLint dirigido a los archivos modificados sin errores; el lint global del repositorio sigue fallando por errores preexistentes fuera del cambio.
- **Publicación de revisión**: el commit funcional `0712cc8` se publicó en `origin/cambios-dario`; Vercel creó automáticamente un Preview de `pachax-app` para esa rama y lo marcó `Ready`, con respuesta HTML verificada mediante acceso protegido. La rama de producción `main` permaneció en `ad3539d` y no hubo despliegue productivo. El servidor local `http://localhost:5190/` respondió HTTP 200.

## Checkpoint: Corrección de Fallback de Precios, Segregación de Snapshots Vacíos y Limpieza de Métricas (03/10/2026)

- **Rama**: `feat/public-platform-admin-foundation`. `main` permanece intacto (`8b4e832`) sin merges ni pushes.
- **1. Corrección Crítica del Bug de Fallback de Precios**:
  - `commercialConfigStore.ts`: Diferenciación explícita entre query exitosa con resultado vacío (`snapshot.empty === true`) y error/indisponibilidad de Firestore.
  - Cuando la consulta de planes publicados a Firestore tiene éxito y devuelve 0 documentos (porque todos están en `draft`), la landing sincroniza `current.plans = []` y `current.extras = []`, impidiendo que los borradores o precios de maquetas se revivan en la vitrina pública.
  - El fallback local solo se activa ante fallo de red o backend inalcanzable.
- **2. Valores por Defecto Compilados Seguros**:
  - `pricingConfig.ts`: Todos los 12 planes estándar por rubro en `PLANS_BY_TEMPLATE` configurados en `status: 'draft'`, garantizando que ningún precio placeholder ($29, $59, $99, etc.) esté marcado como publicado en memoria.
  - Extras comerciales en `COMMERCIAL_EXTRAS` con precios no aprobados ($49, $79, $35, $59) configurados como `status: 'draft'` y con etiqueta referencial `"Cotización personalizada"`. Solo `extra_custom_dev` (desarrollo a medida sin monto fijo) permanece publicado.
- **3. Eliminación de Código Muerto y Precios Legacy**:
  - Eliminados `PRICING_TEASER_CONFIG` y `PUBLIC_PRICING_TIERS` de `pricingConfig.ts`.
  - Eliminado componente huérfano `ProductTrioSection.tsx`.
- **4. Sustitución de Reclamos Cuantitativos SLA**:
  - Reemplazadas afirmaciones no respaldadas en `DEFAULT_LANDING_CONTENT` y en componentes UI:
    - DISPONIBILIDAD: De `"99.9% Uptime"` a `"Operación en la nube"` / `"Alta disponibilidad operativa"`.
    - COBROS: De `"0% Comisiones"` a `"Múltiples métodos"` / `"Cobro directo sin retenciones"`.
    - CONTROL: De `"100% Ciego"` / `"100% transparente"` a `"Cierre y trazabilidad"` / `"Auditoría ciega y transparente"`.
    - SEGURIDAD: De `"0 Brechas"` a `"Aislamiento por empresa"` / `"Aislamiento estricto por empresa"`.
    - Onboarding: De `"100% activo en menos de 5 minutos"` a `"listo y activo de inmediato"`.
- **5. Casos de Prueba Exhaustivos (Suite Platform Security)**:
  - Añadidos 5 casos de prueba unitarios en `tests/adminPlatformSecurity.test.ts`:
    1. Firestore devuelve snapshot exitoso con 0 planes publicados -> landing renderiza 0 planes de pago, no revive placeholders locales.
    2. Firestore devuelve todos los planes en draft -> fallback NO reactiva placeholders compilados.
    3. Firestore devuelve 1 plan publicado legítimo -> la landing muestra únicamente ese plan.
    4. Firestore offline/error -> fallback seguro: cero planes publicados con precios no autorizados.
    5. Extras comerciales en draft -> no se muestran como productos publicados con precio cerrado.
- **6. Validación Integral del Sistema**:
  - `npm run test:platform`: 41/41 tests aprobados (100%).
  - `npm run test:platform-security`: 30/30 comprobaciones de seguridad aprobadas en emuladores de Firebase.
  - `npm run test:distribution`: 55/55 tests aprobados.
  - `npm run test:restaurant`: 43/43 tests aprobados.
  - `npm run typecheck`: 0 errores de TypeScript (`tsc -b`).
  - `npm run build`: Compilación de producción limpia y exitosa (4.58s).
  - `npx eslint`: 0 errores y 0 warnings en los archivos modificados.
  - Servidor de desarrollo local en `http://localhost:5190/` y `http://localhost:5190/admin` respondiendo HTTP 200 OK.

- **Rama**: `feat/public-platform-admin-foundation`. `main` permanece intacto (`8b4e832`) sin merges ni pushes.
- **1. Admin Auth 100% Fail-Closed**:
  - `adminAuthStore.ts`: Eliminado cualquier fallback a claims de token si `platformGateway -> validateOperator` falla.
  - Para ingresar a `/admin`: Firebase Auth válido + `claims.platform === true` + `platformRole` válido + documento en `platformOperators/{uid}` con `active === true` validado por el backend.
  - Si el backend falla por red, timeout o endpoint no desplegado, el acceso se deniega inmediatamente (*"No se pudo verificar tu autorización administrativa. Inténtalo nuevamente."*). Claims solos no confieren acceso.
- **2. Segregación Estricta de Queries Firestore (Landing vs. Admin)**:
  - Landing pública consulta estrictamente con filtro:
    - `query(collection(db, 'platformPlans'), where('status', '==', 'published'))`
    - `query(collection(db, 'platformTemplates'), where('status', '==', 'published'))`
    - `query(collection(db, 'platformExtras'), where('status', '==', 'published'))`
    - `query(collection(db, 'platformMedia'), where('status', '==', 'published'))`
  - Admin consulta la colección completa (draft + published) mediante `syncAdminAllFromFirestore` bajo permisos de operador de plataforma.
  - Firestore Rules evaluadas y testeadas: consultas sin filtro desde clientes no autenticados fallan con `permission-denied`, lecturas directas a borradores fallan, mientras consultas con `where('status', '==', 'published')` pasan exitosamente.
- **3. Eliminación de Guardados Fantasma (No Fakes)**:
  - Todas las mutaciones en `/admin` (`updatePlan`, `togglePublishPlan`, `updateTemplate`, `updateExtra`, `updateLandingContent`) guardan primero en backend/Firestore y sólo actualizan el estado local en caso de éxito.
  - Si la escritura falla, el estado local no se altera, se muestra un banner rojo de error con `AlertCircle`, y los datos del formulario se conservan para no perder el trabajo del usuario.
- **4. Semilla Segura sin Publicación de Placeholders**:
  - `seedDefaultsToFirestore`: Inicializa plantillas y assets como `published`, pero planes y extras con precios como `status: 'draft'`, garantizando que montos de prueba no se publiquen automáticamente en la landing.
  - Se añadieron botones y badges explícitos de "Publicar en landing" (`status: 'published'`) y "Despublicar a borrador" (`status: 'draft'`).
- **5. Alineación de Permisos de `platform_content`**:
  - `platform_content` restringido a gestión de contenido y previsualización de plantillas (`templates.preview`, `content.manage`). Removido `plans.manage` en TypeScript (`src/core/platform.ts`), Functions (`functions/platformAuthorization.cjs`), Rules (`firebase/firestore.rules`) y tests.
- **6. Auditoría Server-Side Atómica**:
  - `functions/platform.cjs` registra atómicamente mutaciones de planes (`publishPlan`, `savePlan`, `deletePlan`) en `platformAuditLogs`.
- **7. Pruebas y Validación**:
  - `npm run test:platform-security`: 30/30 comprobaciones de seguridad aprobadas en emuladores de Firebase.
  - `npm run test:platform`: 36/36 tests aprobados.
  - `npm run test:restaurant`: 43/43 tests aprobados.
  - `npm run test:distribution`: 55/55 tests aprobados.
  - `npm run typecheck`: 0 errores.
  - `npm run build`: Compilación de producción exitosa (4.59s).
  - Auditoría de secretos: cero credenciales hardcodeadas en código ni en `dist/`.

## Checkpoint: Fundación Administrativa Segura, Custom Claims y Persistencia Firestore (03/10/2026)

- **Rama**: `feat/public-platform-admin-foundation`. `main` se mantuvo intacto (`8b4e832`) sin merges ni pushes. Commit vigente publicado en `origin/feat/public-platform-admin-foundation` (`a1050e7`).
- **1. Eliminación Radical de Credenciales Hardcodeadas**:
  - `SEED_ADMIN_EMAIL` y `SEED_ADMIN_PASS` (`PachaxAdmin2026!`) eliminados por completo de `adminAuthStore.ts`, del frontend y de los scripts.
  - Búsqueda exhaustiva con `git grep` confirma cero contraseñas o tokens hardcodeados en frontend, scripts y bundle de producción (`dist/`).
- **2. Autenticación y Autorización Real**:
  - `/admin/login` autentica mediante Firebase Auth SDK oficial (`signInWithEmail`).
  - Autorización administrativa validada mediante Custom Claims criptográficos (`platform: true`, `platformRole: 'platform_owner' | 'platform_admin' | 'platform_support' | 'platform_content' | 'platform_finance'`) combinados con documento protegido en `platformOperators/{uid}` validado server-side vía `platformGateway` (`action: 'validateOperator'`).
  - La autoridad reside exclusivamente en Firebase Auth y backend; `sessionStorage` no confiere ningún privilegio.
  - Guardia seguro en `/admin`: visitante no autenticado es redirigido a `/admin/login`; usuario autenticado sin claim de plataforma recibe pantalla explícita de "Acceso Denegado"; operador autorizado accede a la consola. No se cargan datos antes de verificar autorización.
- **3. Bootstrap Seguro de Platform Owner**:
  - `scripts/bootstrap-platform-owner.cjs` y `functions/platformBootstrap.cjs` actualizados con soporte para `--email` y `--uid`.
  - Validación estricta que rechaza proyectos ajenos y exige confirmación explícita (`--confirm "BOOTSTRAP <projectId> <targetUid>"`).
  - Asigna Custom Claims `{ platform: true, platformRole: 'platform_owner' }`, crea documento protegido `platformOperators/{uid}` y registra log en `platformAuditLogs`. No almacena contraseñas.
- **4. Persistencia Central en Firestore y Draft vs. Published**:
  - `commercialConfigStore.ts` conectado a Firestore para:
    - `platformConfig/publicLanding`: Textos Hero, métricas, títulos de sección, WhatsApp oficial (`+591 77987776`).
    - `platformTemplates/{templateId}`: Plantillas comerciales con orden, acento, bullets y estado.
    - `platformPlans/{planId}`: Planes comerciales por plantilla con precios, límites y características.
    - `platformExtras/{extraId}`: Servicios y módulos complementarios.
    - `platformMedia/{assetId}`: Assets fotográficos oficiales y puntos focales.
    - `platformAuditLogs`: Registro de auditoría de cada mutación administrativa con UID y rol del operador.
  - Aislamiento estricto: la landing pública solo lee documentos con `status: 'published'`. El admin visualiza y edita tanto borradores (`draft`) como publicados, estampando metadatos de auditoría (`publishedAt`, `publishedBy`, `updatedAt`, `updatedBy`).
  - Fallback elegante: si Firestore tarda o está en modo offline, se sirve la configuración por defecto de forma instantánea sin romper la experiencia pública.
- **5. Firestore Security Rules**:
  - `firebase/tenant-core.rules` y `firebase/firestore.rules` actualizados con funciones de verificación (`isPlatformOperator()`, `isPlatformOwner()`, `isPlatformAdminOrOwner()`, `isPlatformContentOrHigher()`).
  - Público y clientes normales tienen lectura restringida a documentos con `status == 'published'` y prohibición total de escritura (`write: if false`).
  - Operadores escriben de acuerdo a su rol administrativo específico.
- **6. Gestión de Operadores (Nueva Pestaña Administradores)**:
  - Nueva sección `Administradores` en `/admin` visible exclusivamente para `platform_owner`.
  - Callable `platformGateway` ampliado con acciones `listOperators` y `manageOperator` para asignar roles o habilitar/deshabilitar operadores mediante Firebase Admin SDK server-side.
- **7. Clientes y Dashboard con Datos Reales**:
  - `ClientsSection.tsx`: Eliminado `SYSTEM_TENANTS` y datos ficticios. Ahora consume la colección real `tenants` desde `platformGateway` / Firestore, mostrando "No disponible" ante propiedades ausentes.
  - `DashboardSection.tsx`: Métricas calculadas con datos reales de la base de datos (tenants totales, distribución por plantilla, plantillas activas, planes publicados, extras publicados).
  - Facturación y MRR muestran de forma explícita y transparente: «Sin integración de facturación».
- **8. Validación y Tests**:
  - `npm run typecheck`: 0 errores.
  - `tests/adminPlatformSecurity.test.ts`: Nueva suite con pruebas de control de acceso para visitante, cliente normal, soporte, contenido, admin y owner, y aislamiento draft/published.
  - `npm run test:platform`: 36/36 tests aprobados.
  - `npm run test:restaurant`: 43/43 tests aprobados.
  - `npm run test:distribution`: 55/55 tests aprobados.
  - `npm run build`: Compilación de producción exitosa en 4.7s.
  - `dist/` inspeccionado: Cero secretos.
  - Servidor local en `http://localhost:5190/` y `http://localhost:5190/admin` responde HTTP 200.

## Checkpoint: Cierre Landing Pública y Fundación Panel Administrativo Seguro (03/10/2026)

- **Rama**: `feat/public-platform-admin-foundation`, creada a partir de `feat/public-platform-premium-v2`. `main` se mantuvo intacto sin merges ni pushes directos. Rama publicada en `origin/feat/public-platform-admin-foundation` (commit `5d9099e`).
- **Parte A: Experiencia Pública y Cumplimiento de Regla 28**:
  - **Coverflow 3D**: Proporciones de tarjetas ajustadas (`clamp(215px, 25vw, 275px)` por `clamp(310px, 36vw, 395px)`), ranura de imagen ampliada al 68% de la tarjeta para eliminar el recorte forzado de encuadres (salón, almacén, barra, báscula), viñeta degradada suavizada a `to-black/15` para conservar contraste y detalle fotográfico, puntos focales por asset calibrados.
  - **Regla 28 (Diseño Anti-IA)**: Cero emojis, cero iconos de estrellitas/Sparkles, cero insignias o píldoras flotantes genéricas. Cabeceras con kickers editoriales mayúsculos y sobrios.
  - **Catálogo de Plantillas (Sección 2)**: Reemplazo de bloques de texto empaquetados por un dossier editorial con bordes sutiles, detalles operativos y llamadas directas a las demos canónicas.
  - **Planes Comerciales (Sección 3)**: Desacoplado 100% de JSX hardcodeado, consumiendo `useCommercialConfig()` y filtrando únicamente planes `published`. Selector dinámico de rubro y ciclo mensual/anual (-15%). Bloque destacado de cotización a medida con enlace dinámico de WhatsApp.
  - **Sección 6 (Extras y Portafolio Estratégico)**: Rediseño asimétrico completo. Tarjeta prominente de «Desarrollo y Adaptación a Medida» (alcance técnico, SLA, integración fiscal/hardware) a la izquierda, combinada con franjas de servicios complementarios (Marketing, Branding, Soporte VIP 24/7, Automatizaciones API) a la derecha. Cero grids genéricos de 6 cajas iguales.
- **Parte B: Fundación Administrativa Segura (/admin y /admin/login)**:
  - Sin enlaces visibles en la barra de navegación pública.
  - Autenticación controlada exclusiva para Platform Operators (`platform_owner` y `platform_admin`), con operador semilla verificado (`admin@pachax.com`) e integración fail-safe con Firebase Auth claims.
  - 8 secciones operativas: Dashboard (KPIs, adopción por rubro, disponibilidad de infraestructura y aviso explícito de facturación manual), Plantillas (editor en vivo con previsualización 1:1 de tarjeta Coverflow), Planes (gestión de precios USD, límites y entitlements), Extras (gestión de servicios estratégicos), Contenido Landing (textos hero, WhatsApp oficial +591 77987776, títulos de secciones), Biblioteca Media (5 assets conceptuales fotográficos con puntos focales), Clientes/Tenants (supervisión de empresas activas con aviso de pasarela pendiente), y PACHAX Studio (previsualización embebida interactiva mediante iframe con selectores de plantilla, dataset y rol).
- **Verificación Automatizada CDP y Tests**:
  - `verify-landing-cdp.mjs` ejecutado con éxito en Edge Headless:
    - Sin desbordamiento horizontal en 6 viewports (`1920x1080`, `1440x900`, `768x1024`, `430x932`, `390x844`, `360x800`).
    - Interacciones Coverflow 3D validadas en desktop y móvil (clic lateral, flechas, dots).
    - Acceso no autenticado a `/admin` protegido con redirección instantánea a `/admin/login`.
    - Autenticación de operador semilla probada, accediendo al shell administrativo y navegando por las 8 pestañas con captura de screenshots de evidencia en `public/brand/verification/`.
  - Typecheck (`tsc -b`): 0 errores.
  - Suites de pruebas: `test:platform` (28/28), `test:restaurant` (43/43), `test:distribution` (55/55).
- **Resolución de Deployments Vercel**:
  - Error TS6133 en `AdminShell.tsx` resuelto eliminando el import no utilizado de `useEffect` (commit `f910ce3`).
  - Nuevo Preview Deployment generado en Vercel (`pachax-app`): `https://pachax-1zwvkyla3-pachaxbo-8256s-projects.vercel.app` en estado **Ready** (duración 26s, HTTP 200 verificado).

## Rama de revisión: Restaurante kiosk/POS (30/09/2026)

- `feat/restaurant-kiosk-redesign` se creó en un worktree independiente desde `origin/main` `e20dd98`. No hay merge, push ni despliegue. La instalación original en G: no se tocó.
- `RestaurantExperience` sigue siendo el renderer único de Restaurante para app autenticada, demo y Studio. Se retiró el sidebar y la barra inferior; el menú superior se abre por hover o botón en escritorio y el menú móvil muestra solo módulos permitidos. El POS usa tarjetas de producto con imagen, dos columnas en teléfonos, búsqueda, carrito derecho reservado y barra móvil «Ver pedido». Las operaciones, IDs, acciones, permisos y contratos anteriores permanecen.
- Configuración incorporó «Apariencia / Tema» con presets, colores editables, vista previa y contraste derivado. Producción guarda `primaryColor` y `accentColor` mediante `updateRestaurantBranding`/`tenantGateway` del tenant activo; demo usa almacenamiento local aislado. Studio transmite su branding al mismo renderer. El preview de Studio ahora admite pantalla completa; se corrigió un fallo previo que hacía que «Simular rol» mostrara el menú de equipo.
- QA manual en demo local, puerto 5193: navegación por los 14 módulos, POS con tarjeta y botón +, pedido local enviado a cocina, carrito móvil, Cocina, Historial, tema guardado y conservado al recargar, roles Caja y Cocina en Studio, tamaños 360/390/430/768/1024/1280/1440/1920 sin overflow horizontal ni salto del ancho del catálogo al agregar productos. Fullscreen de Studio ocupa el viewport completo.
- `npm run typecheck`, `npm run test:restaurant` (25/25), `npm run test:platform` (27/27), `npm run build:emulator` y ESLint focal de shell/tema/demo pasan. `npm run build` productivo se detiene en la validación existente de seis variables Firebase ausentes; no se usaron credenciales ficticias. ESLint de archivos compartidos preexistentes conserva avisos anteriores de pureza/`any`.
- Pendiente para producción: configurar el nuevo proyecto Firebase y conectar el proveedor operacional real de Restaurante. La app autenticada sigue usando el adaptador fail-closed preexistente para órdenes; la pantalla «Impresoras» continúa siendo un simulador de hardware. Conviene validar impresión y táctil en dispositivos físicos antes de publicar.

## Entrega final desde Barra (28/09/2026, trabajo local sin commit)

- En `cambios-dario`, sobre `origin/main` `8efda0e`, Barra usa la transición existente `deliverRound` al llegar a `ready`. La acción muestra el mesero asociado o «Marcar entregado» para un pedido directo, bloquea dobles pulsaciones y retira la ronda de la cola al entregarla. Cuentas sigue fuera del menú; no se alteraron POS ni la distribución de navegación.
- La entrega conserva pago, stock, cortesía e historial. El backend admite la entrega de Barra y mantiene el cierre de mesa en Servicio. El historial muestra la hora y el actor de entrega. Al abrir Barra desde una página desplazada, la vista vuelve al inicio para que el título no quede bajo el encabezado.
- Verificación: pruebas Nightclub 31/31, build de emulador y ESLint focal aprobados; la prueba transaccional de Firebase pasó contra los emuladores de `demo-pachax-platform`. QA manual de mesa pagada y pedido en barra anónimo comprobó preparación, entrega y salida de la cola. El lint global conserva errores anteriores ajenos a Nightclub.

## Restauración del flujo anterior de Nightclub (28/09/2026, sin commit)

- En `cambios-dario` se restauraron los cambios locales de los intentos de modificar la entrega y la navegación al estado aprobado `8efda0e`. La única diferencia funcional pendiente es que `Cuentas` ya no figura en el menú visible. Su página, datos y lógica permanecen; Barra, POS, permisos y orden de navegación conservan el comportamiento anterior. Build de emulador aprobado y localhost verificado.

## Integración a main: Nightclub premium config (27/09/2026)

- `main` avanzó por fast-forward desde `23e17e7` hasta el trabajo aprobado `1ce8467` de `codex/nightclub-premium-config`, sin conflictos ni reescritura de historial. La rama incorpora el shell premium, dashboard Operación nocturna, Configuración funcional, branding local de demo, zonas/mesas y reservas sobre la experiencia canónica compartida por Demo y Studio.
- Se verificaron TypeScript, ESLint focal, Nightclub 30/30, Platform 27/27, Restaurante 25/25, Distribución 55/55 y build de emulador. El QA cubrió demo completa, demo vacía y Studio, con identidad, acordeones, previews locales de logo/portada, reserva, POS, consola y overflow.
- Continúan pendientes la revisión sección por sección de Nightclub, onboarding real, provider tenant Nightclub, Firebase Storage, operaciones productivas y offline Android/SQLite. Producción continúa fail-closed y no se realizó ningún despliegue.

## Checkpoint: Nightclub premium, configuración funcional y reservas (27/09/2026)

Rama `codex/nightclub-premium-config`, creada desde `origin/main` en `23e17e7` después de integrar en la base el historial de Barra y los flujos pagados de Dario. No se reutilizaron ramas antiguas ni se modificó la aplicación original del cliente.

- La experiencia canónica Nightclub recibió un shell oscuro premium, navegación sobria con Lucide, dashboard de operación nocturna, hero configurable, métricas, zonas compactas, actividad de Barra y resumen operativo. Demo pública y Studio siguen renderizando el mismo `NightclubExperience`.
- Configuración ahora usa secciones desplegables reales para identidad, apariencia, zonas/mesas y operación. Nombre, subtítulo, colores, logo y portada se guardan dentro del dataset demo persistente. Logo, portada e imágenes de producto se seleccionan desde el dispositivo, con vista previa y límite de 1,5 MB.
- La persistencia de imágenes es deliberadamente local en demo y la UI lo informa. Producción continúa fail-closed hasta conectar repositorio tenant y Storage; no se simula una persistencia remota.
- Zonas permite reservar una mesa libre, cancelar la reserva, confirmar llegada abriendo una cuenta y asignar un cliente a una cuenta activa. El dominio valida capacidad, hora, duplicados y turno. Configuración permite crear, editar y eliminar zonas/mesas con protección de cuentas y reservas activas.
- QA manual comprobó guardado de identidad y reserva contextual. Matriz responsive `360x800`, `390x844`, `768x1024`, `1366x768` y `1920x1080` sin overflow horizontal; Studio cargó el iframe canónico sin errores de consola.
- Verificación: TypeScript, lint focal, Nightclub 30/30, Platform 27/27, Restaurante 25/25, Distribución 55/55 y build de emulador aprobados. El build conserva únicamente las advertencias conocidas de chunks grandes e importación dinámica de Firebase.

Pendiente: conectar el proveedor operacional remoto de Nightclub, branding tenant y Storage antes de habilitar producción; validar carga y compresión de imágenes con dispositivo físico. No se realizó deploy.

## Integración vigente de cambios de Darío e historial de Barra (27/09/2026)

- En `cambios-dario` se integró `origin/feat/nightclub-bar-history` (`33cebf6`) con el trabajo previo de Darío. El historial canónico muestra jornadas, mesas y pedidos en barra, productos por ubicación, filtros y cronología de pagos, cortesías de socios y reembolsos. Los datos de cada línea conservan nombre, precio, categoría y valor al momento de la operación.
- La integración conserva el flujo vigente: cada ronda se paga antes de enviarse a Barra; «Pedido en barra» puede quedar anónimo o llevar nombre opcional; las cortesías se autorizan por socio y cupo. El historial expone el reembolso permitido para pedidos pagados aún no entregados, con reversión de pago y stock. No se incorporaron los comandos antiguos de ronda sin pago, descuento sobre saldo o cortesía genérica.
- La demo incluye un turno anterior para comprobar cruces de medianoche y filtros. Nightclub sigue pendiente del adaptador productivo seguro indicado en `docs/NIGHTCLUB-PEDIDOS.md`; la vista histórica opera sobre los datos de demo/Studio. No hubo despliegue de Firebase.

## Ajuste vigente: pedido en barra sin cliente obligatorio (27/09/2026)

- En `cambios-dario`, con `origin/main` `a160c9b` integrado, el POS presenta «Pedido en barra» donde antes decía «Cuenta personal». Conserva el destino interno `customer`, los IDs y el flujo financiero. El cliente existente y el nombre de referencia son opcionales; si se escribe un nombre, se conserva, y si queda vacío no se crea ningún cliente ficticio. La validación del dominio y el comando `openAccount` aceptan esa referencia vacía sin alterar la apertura de mesas.
- Verificación: `npm run test:nightclub` 23/23, prueba Firestore/Functions de pedidos con casos anónimo y «Juan», `npm run typecheck`, ESLint focal y `npm run build:emulator` pasan. La demo local permitió abrir un pedido anónimo, cobrar una cerveza y registrar una ronda autorizada. La cerveza de la demo está configurada como `Directo`, por lo que queda lista sin entrar en la cola de preparación de Barra; los productos configurados como `Barra` conservan su flujo anterior. El lint global mantiene errores previos ajenos al ajuste y el build productivo exige las seis variables Firebase reales.
- No hubo commit, push, merge ni despliegue. Continúa pendiente la conexión productiva de Nightclub descrita en `docs/NIGHTCLUB-PEDIDOS.md`.

## Checkpoint vigente: pedidos pagados por ronda en Discoteca (27/09/2026)

- En `cambios-dario` se hizo fast-forward seguro primero a `c20866d` y luego a `origin/main` `a160c9b`, respaldando el trabajo local en `tmp/backup-before-nightclub-orders-20260927` y stashes recuperables. Se recuperaron los cambios previos de Restaurante, scripts, documentación y cortesías y se preservó el nuevo selector de destino del POS y el núcleo de comandos fiable de `main`. No hubo commit, push, merge hacia `main` ni despliegue.
- Demo/Studio usan el flujo mesa ocupada → borrador local → cobro exacto por ronda → pedido autorizado a Barra → preparando → listo → entregado. La mesa acepta rondas adicionales pagadas; el cierre termina la ocupación y no recauda de nuevo. Cortesías se registran aparte con autorización de socio, cupo, inventario y reporte sin ingreso en Caja. Reembolsos antes de entrega conservan auditoría y revierten pago/stock.
- El backend de `main` `nightclubCommand` se extendió con `settleRound`, `advanceRound`, `deliverRound`, `finishOccupancy` y `refundRound` sobre documentos tenant normalizados en una transacción Firestore idempotente; el emulador `demo-pachax-platform` verificó doble petición, concurrencia de stock, permisos y reembolso. Se deshabilitaron los comandos antiguos de ronda sin pago/cobro total mediante el mapa de permisos. Rules niegan escrituras de cliente a rondas, pagos y operaciones. No hay migración destructiva.
- **Pendiente productivo:** `NightclubApp` mantiene el cierre seguro de la base nueva; falta conectar un adaptador `NightclubRepository` y unificar el gateway de cortesías heredado (dataset agregado) con los documentos normalizados. No presentar la demo como multiusuario ni desplegar estas rutas como funcionalidad terminada. Ver `docs/NIGHTCLUB-PEDIDOS.md`.
- `npm run test:nightclub` pasa 22/22, `npm run test:platform` 27/27, aislamiento tenant en emuladores 42 comprobaciones y prueba transaccional de pedidos 4 grupos. Typecheck, lint focal y build de emulador pasan. `http://localhost:5190/demo/nightclub?data=full` respondió 200 desde `cambios-dario`. El build de producción requiere los seis valores Firebase reales que siguen sin estar configurados; el lint global mantiene errores heredados ajenos a esta tarea.

## Base de `main` integrada el 27/09/2026

- El POS Nightclub incorporó desde `main` un selector de zona/mesa o cuenta personal posterior al armado del borrador, sin cuenta predeterminada ni borrado del carrito al cambiar destino. La demo usa ancho completo y la interfaz canónica de Studio. Esta base tuvo QA previo en 360×800, 390×844, 768×1024, 1366×768 y 1920×1080; el flujo de cobro por ronda actual requiere una nueva revisión visual.
- El núcleo `feat/nightclub-reliability-core` ahora forma parte de `main`: outbox, `nightclubCommand`, colecciones tenant por sucursal, Rules y pruebas. El cobro por ronda de este checkpoint usa ese comando y mantiene el límite de producción cerrado hasta conectar el provider real.

## Trabajo local de Darío: Socios y cortesías de Discoteca (25/09/2026)

- `cambios-dario` se avanzó por fast-forward de `f427131` a `origin/main` `28fb708` después de respaldar los diez archivos locales pendientes. Se restauraron Mesas, Caja, Inventario, scripts y documentación; los conflictos documentales `AGENTS.md` y `CONTEXTO.md` se resolvieron conservando ambas líneas de trabajo. No hubo commit, push, merge hacia main ni despliegue. El stash de seguridad permanece como respaldo.
- La demo/Studio de `nightclub_lounge` añade Socios con cupos configurables, cortesías de botellas vinculadas opcionalmente a mesa/cuenta, salida y reversión en `inventoryMovements`, costo interno si existe `unitCost`, historial y reporte. La cuenta muestra la cortesía a Bs 0 sin alterar catálogo, venta o efectivo. El uso se deriva del historial por ventana temporal; se bloquea cambiar la política después de registrar cortesías sin una transición auditada.
- El callable tenant `nightclubCourtesyGateway` aplica una transacción Firestore sobre el estado canónico de Discoteca, comprueba permisos y operación idempotente, y las reglas deniegan escrituras directas. La prueba de emulador confirmó que dos cajeros compitiendo por una botella producen una única entrega. **La app autenticada existente todavía usa un fixture en memoria**: Socios/cortesías se deshabilitaron allí hasta conectar toda su operación al estado tenant. Ver `docs/NIGHTCLUB-CORTESIAS.md`; no afirmar que la demo es multiusuario en producción.
- Pasan `npm run typecheck`, `npm run build:emulator`, `npm run test:nightclub` (14), `npm run test:restaurant` (25), `npm run test:platform` (24), lint focal y prueba de emulador para concurrencia/permisos. Lint global conserva 243 errores y 9 avisos heredados. Browser QA en `http://localhost:5190/demo/nightclub?data=full`: alta de socio, entrega en VIP 1, línea a Bs 0 sin aumentar el total, acceso rápido desde POS y anulación con restitución del cupo. La demo conserva el socio de prueba «Carlos QA» y su registro anulado.

## Checkpoint vigente: integración de backend seguro y operaciones Nightclub (25/09/2026)

Rama `codex/integrate-backend-nightclub`, creada desde `origin/main` en `f427131`. Integra la rama acumulativa `feat/nightclub-live-cash-balance` (`dc2b1bc`, `1350f09`, `6d1d5df`) y el backend completo de `feat/secure-tenant-onboarding` (`580f714`, `27f6a61`, `e52241c`, `4d1495f`). Los únicos conflictos fueron `AGENTS.md` y este documento; se resolvieron conservando el protocolo actual, las reglas canónicas de plantillas, la propiedad de módulos y el contrato de seguridad backend.

### Backend y Functions integrados

- `tenantGateway`, `platformGateway` y los triggers tenant usan `southamerica-west1`; los entrypoints heredados `restaurants/pachax` permanecen explícitamente en `us-central1` hasta retirar sus consumidores. El cliente comparte las mismas constantes en `src/config/functions.ts`.
- Platform exige custom claim más operador activo protegido. Support View conserva identidad, empieza read-only y requiere elevación temporal, motivo y auditoría para editar.
- `completeOnboarding` deriva UID, tenant determinístico, owner, roles, sucursal principal, link, perfil y auditoría dentro de una transacción idempotente. No acepta roles, owner ni privilegios Platform desde el cliente.
- La regeneración de Rules corrigió el artefacto `firebase/firestore.rules` para incluir los bloqueos de `users/{uid}/onboarding/**` y `platformBootstrap/**` ya definidos en `firebase/tenant-core.rules`.
- Se añadió cobertura de integración que crea un tenant `nightclub_lounge` y comprueba su owner, documento tenant y seis roles del template canónico.
- El proyecto remoto `pachax-platform` fue confirmado explícitamente con la cuenta PACHAX. No había Functions desplegadas al hacer esta verificación. No se ejecutó bootstrap ni se crearon usuarios reales.

### Operaciones Nightclub integradas

- El controlador canónico conecta salón, POS, rondas, consumo de stock, caja, clientes, productos e inventario sobre el adaptador local de demo/Studio.
- Floor management administra zonas y mesas con identidades estables. La caja muestra saldo en vivo y exige cuentas cerradas antes del arqueo.
- Esta integración no convierte el adaptador local en persistencia productiva: repositorio tenant, operaciones server-side y Rules específicas de Nightclub siguen pendientes.

### Validación de integración

- Node `22.23.3` confirmado por Functions Emulator (`Using node@22 from host`).
- Typecheck, build de emulador y build de producción aprobados.
- Dominio: Platform 24/24, Distribución 55/55, Restaurante 25/25, Caja 1/1 y Nightclub 6/6.
- Backend en emuladores `demo-pachax-platform`: Platform Security 19/19, aislamiento tenant A/B/C 21/21, onboarding 16/16 y Rules/operaciones heredadas 56/56.
- Sintaxis de todos los `.cjs`, ESLint focalizado de Nightclub/gateway/configuración y `git diff --check` aprobados.
- Advertencias no bloqueantes: chunks grandes de Vite, importación estática/dinámica de Firebase Functions y aviso del CLI sobre versión de `firebase-functions`; `functions/package.json` permanece fijado al contrato Node 22 y la instalación no reportó vulnerabilidades.

Los checkpoints siguientes se conservan como historial técnico. Si contradicen este bloque superior, prevalece el checkpoint vigente.

## Checkpoint histórico: backend Platform y onboarding seguro antes de integración (22/09/2026)

Rama `feat/secure-tenant-onboarding`, publicada en `origin` con backend funcional hasta `e52241c`. La rama conserva los commits `580f714` (región de Functions), `27f6a61` (seguridad Platform) y `e52241c` (onboarding seguro). No se desplegaron Functions ni Rules, no se ejecutó el bootstrap real, no se conectó `/register` y no se hizo merge a `main`.

### Estado backend preservado en esta rama

- Platform exige custom claim `platform: true` y operador activo en `platformOperators/{uid}`. Support View mantiene la identidad del operador, empieza read-only y requiere elevación temporal, motivo y auditoría para mutaciones permitidas.
- `tenantGateway.completeOnboarding` crea de forma atómica e idempotente el perfil global, tenant, owner membership, tenant link, roles, branch `main`, estado de onboarding y auditoría. El servidor deriva UID, tenant inicial, rol owner y permisos; no los acepta del cliente.
- El contrato futuro de `/register` está en `docs/REGISTER-ONBOARDING-CONTRACT.md`: Firebase Auth Client crea la cuenta y la creación del tenant pasa exclusivamente por la Function. La UI de registro no se conectó en esta fase.
- Un operador Platform activo recibe `permission-denied` en `completeOnboarding`. Antes del bootstrap real se debe decidir si Platform y tenant owner usarán identidades separadas o si se diseñará un flujo administrativo explícito. No debilitar esta barrera para facilitar el registro.
- Storage continúa fuera del onboarding. No se añadieron cargas de logos ni reglas nuevas de Storage.

### Evidencia backend ya ejecutada

- Runtime objetivo Node `22.23.2` confirmado por Functions Emulator.
- Typecheck y build aprobados.
- `test:platform`: 20/20.
- `test:platform-security`: 19/19.
- `test:tenant-core`: 21/21, incluido aislamiento A/B/C y miembro desactivado.
- `test:onboarding`: 15/15, incluidos concurrencia, reintentos, estado parcial, tenant previo, campos no permitidos y operador Platform bloqueado.
- `test:distribution`: 55/55.
- Suite de Rules/operaciones: 56/56.

### Estado observado de `origin/main`

Durante este cierre se ejecutó `git fetch origin`. `origin/main` está en `958efa1` y contiene seis commits que aún no están en esta rama, incluidos:

- `80afc91`: `DistributionExperience` compartida por producción, Studio y demo.
- `1cd27e4`: ampliación visual de turnos y mesas de Restaurante.
- `abb32af`: `RestaurantExperience` canónica y conexión productiva por `restaurant_pos`.

Por tanto, el estado vigente de `main` ya incluye experiencias canónicas conectadas para Producción/Distribución y Restaurante. Las afirmaciones antiguas más abajo que describen Restaurante como demo, desconectado o pendiente pertenecen a checkpoints históricos y no describen el estado actual de `main`. Comercio / Venta rápida (`gelateria_weight_cafe`) todavía tiene pendiente su `QuickRetailExperience` canónica.

Esta rama está tres commits por delante y seis por detrás de `origin/main`. La integración se difirió deliberadamente: los seis commits entrantes forman un bloque visual amplio y continúa trabajo paralelo de Restaurante. Mezclarlo en este cierre documental aumentaría el riesgo de conflicto en `CONTEXTO.md` y de incorporar un estado intermedio ajeno al backend. No se descartó ni sobrescribió trabajo de ninguna rama.

### Regla permanente para nuevas funciones

Una función no está terminada por existir visualmente. Debe completar la cadena:

`UI -> contrato de dominio -> repositorio/gateway -> permisos -> Rules/Function -> aislamiento tenant -> auditoría cuando corresponda -> pruebas positivas y negativas`.

El criterio exige UI, datos reales, autorización, aislamiento tenant, seguridad y pruebas comprobadas. La lista operativa está en `docs/SECURE-FEATURE-CHECKLIST.md` y aplica a todas las plantillas. No copiar Rules de Distribución literalmente: cada dominio debe modelar sus propias operaciones, roles, branch/route, estados y riesgos. No confiar en `tenantId`, owner, rol, permisos, totales, precios, descuentos ni transiciones sensibles enviados por el cliente.

La regla visual permanente es **Single Canonical Template Experience**:

- `route_distribution` -> `DistributionExperience`.
- `restaurant_pos` -> `RestaurantExperience`.
- `gelateria_weight_cafe` -> `QuickRetailExperience`, pendiente.

Producción, Studio y demo pública reutilizan la misma experiencia; solo cambian adaptadores de datos, sesión, permisos, tenant, mocks y efectos externos.

### Primer paso de la próxima sesión

1. Ejecutar `git status`, `git branch --show-current` y `git fetch origin`.
2. Revisar los commits nuevos de Restaurante que hayan entrado después de `958efa1` y esperar a que el bloque paralelo esté estable.
3. Con el árbol limpio, integrar `git merge origin/main` dentro de `feat/secure-tenant-onboarding`; resolver `CONTEXTO.md` preservando tanto el historial visual como este checkpoint backend.
4. Ejecutar la suite completa con Node 22 antes de subir la rama integrada.
5. Auditar módulo por módulo la cadena real de productos, usuarios, inventario, clientes, caja, turnos, mesas, pedidos, cocina y configuración. Para cada operación mapear rol, tenant/branch/route, gateway, Rules/Function, auditoría y pruebas positivas/negativas antes de implementar huecos.

No desplegar, ejecutar bootstrap, conectar `/register`, construir `/platform`, modificar Storage ni avanzar diseño durante ese primer paso de sincronización.

## Checkpoint: backend de seguridad PACHAX Platform (22/09/2026)

Rama `feat/platform-security-backend`, creada desde `origin/main` en `57a5d9e`. Esta fase solo prepara backend; no añade `/platform`, onboarding ni cambios visuales. No se desplegaron Functions, no se ejecutó el bootstrap real y no se hizo merge a `main`.

### Implementado

- Autorización Platform de doble fuente: custom claim `platform: true` más documento protegido `platformOperators/{uid}`, validado en cada acción. Roles server-side: `platform_owner`, `platform_admin`, `platform_support` y `platform_finance`.
- `platformGateway` con validación de operador, directorio paginado, detalle tenant acotado, lectura de contratos de templates, sesiones Support View, elevación temporal, actualización allowlisted y consulta de auditoría.
- Support View conserva el UID del operador. Inicia read-only; la edición requiere `support.elevate`, confirmación, motivo y sesión vigente de 15 minutos. Firestore Rules nunca da bypass directo al operador.
- Auditoría Platform con `operatorUid`, acción, tenant, motivo y timestamp de servidor. Colecciones de operadores, bootstrap, sesiones y auditoría están cerradas al cliente.
- Bootstrap administrativo de uso único en `scripts/bootstrap-platform-owner.cjs`; no contiene identidades ni secretos, preserva claims existentes, reserva un único UID y se puede reanudar solo para ese UID si queda pendiente. Procedimiento en `docs/PLATFORM-BOOTSTRAP.md`. No fue ejecutado contra producción.
- Firestore real confirmado en Santiago. Tenant/Platform Functions v2 y su cliente explícito se prepararon para `southamerica-west1`. Los entrypoints legacy `restaurants/pachax` continúan separados en `us-central1`.

### Evidencia

- Node `22.23.2`: Functions Emulator confirmó `Using node@22 from host`.
- `test:platform-security`: 19/19, incluidos callable real, bootstrap único, tenant sin enumeración/autopromoción, soporte sin elevación, expiración, operador desactivado, identidad y región.
- `test:tenant-core`: 21/21, aislamiento A/B/C y callable tenant en Santiago.
- `test:platform`: 20/20. `test:distribution`: 55/55. Suite legacy de Rules/operaciones: 56/56.
- Typecheck y build aprobados. Vite conserva advertencias existentes de chunks grandes y un import dinámico/estático de Firebase Functions.

### Pendiente

- Revisar y aprobar esta rama; desplegar Functions solo cuando billing y el destino remoto estén expresamente aprobados.
- Ejecutar el bootstrap real únicamente después de revisar el UID y el procedimiento final.
- Construir `/platform` y conectar su UI al gateway en una tarea posterior.
- Implementar gestión autenticada de operadores posteriores al primer owner. El bootstrap no sirve para añadir propietarios arbitrarios.
- Retirar los entrypoints legacy `restaurants/pachax` y su región `us-central1` cuando termine la migración de sus consumidores.

## Checkpoint vigente: PACHAX Studio & Demos Desacopladas (22/09/2026)

Rama `feat/pachax-studio`. Se implementó un entorno interno de desarrollo y previsualización (**PACHAX Studio**) desacoplado de Firebase, Cloud Functions y autenticación real, junto con rutas públicas de demostración (`/demo`, `/demo/restaurant`, `/demo/distribution`, `/demo/retail`).
## Trabajo local de Darío conservado durante la actualización (25/09/2026)

## Inventario: mejora visual en cambios-dario (25/09/2026)

- `git fetch --all --prune` confirmó `HEAD...origin/main = 0/0`; no hizo falta integrar commits. Se conservaron los cambios locales anteriores de Mesas, Caja, scripts y documentación. Sin commit, push ni merge.
- `RestaurantInventory` mantiene el modelo `Product`, `InventoryMovement`, los callbacks `onSaveProducts`/`onInventoryMovement` y el descuento automático de pedidos de `inventoryEngine`. No se cambiaron reglas de stock ni cálculos del dominio.
- La vista muestra total de insumos, bajo stock, agotados y valor estimado por `stockBase × unitCost`; si falta costo, lo indica. Las tarjetas filtran, y los filtros de estado/categoría se combinan con búsqueda y ordenamiento. Estados reales: Normal, Stock bajo, Sin stock y Desactivado; no se inventó un umbral crítico. Barras discretas complementan las cantidades en unidad base.
- La tabla tiene acciones principales y menú de editar/desactivar/activar; en móvil muestra tarjetas. Un panel lateral reúne datos del insumo y movimientos recientes. La pestaña Movimientos conserva filtros existentes y muestra tipo, cantidad, stock anterior/nuevo, origen, motivo, fecha y usuario. El formulario común de crear/editar agrupa información e inventario/costo, permite escoger categorías ya presentes o ingresar otra como texto libre, muestra unidad y valor estimado, y valida junto a los campos. No se creó catálogo de categorías ni cambió su persistencia.
- QA manual en demo: crear insumo con stock bajo, validar nombre obligatorio, editar costo, registrar entrada, ajustar a cero, observar valor/KPI/alerta, filtrar, buscar, ordenar, desactivar/reactivar, abrir detalle y revisar movimientos. Se restauró el dataset `full`. Sin overflow horizontal a 390, 768, 1024 y 1366 px; modal comprobado en móvil y laptop; sin errores de consola.
- Aprobados: typecheck, lint focal de `RestaurantInventory.tsx`, `test:restaurant` 25/25, `test:cash` 1/1, `test:platform` 24/24, `build:emulator` y `git diff --check`. Lint global mantiene 244 errores y 9 avisos preexistentes. Vista local: `http://localhost:5190/demo/restaurant?data=full`.

## Caja & Control de Turnos: mejora visual en cambios-dario (25/09/2026)

- `git fetch --all --prune` confirmó `HEAD...origin/main = 0/0`; no se necesitó integración. Se preservaron los cambios locales previos de Mesas, scripts y documentación. Sin commit, push ni merge.
- `RestaurantCash` conserva `cashEngine`, registro/edición/eliminación de movimientos, impresión, arqueo, bloqueo por cuentas abiertas y cierre. La pantalla ahora separa Ventas y Caja, destaca total vendido y efectivo esperado, muestra fórmula por componentes y distribución dinámica por método de pago.
- Resumen del turno usa `shift.openedAt` y pedidos pagados del mismo turno. La gráfica horaria usa exclusivamente `payments.createdAt` o `paidAt` existentes; si no hay marcas de tiempo, muestra estado vacío. Movimientos tienen filtros por `income`/`expense`, búsqueda local, tabla de escritorio y tarjetas móviles. El aviso de cuentas abiertas muestra el conteo y navega a Mesas mediante el módulo canónico.
- El modal compara esperado, contado y diferencia con estados Exacto/Faltante/Sobrante. No se modificaron fórmulas financieras ni backend. Se validó manualmente en demo con ingresos, salidas, filtro, búsqueda, cero ventas, bloqueo de cierre y cierre exacto; se restauró la demo `full` a su dataset limpio. Sin desbordamiento horizontal a 390, 768, 1024 y 1366 px.
- Aprobados: typecheck, lint focal de los dos archivos editados, `test:restaurant` 25/25, `test:cash` 1/1, `test:platform` 24/24 y `build:emulator`. Lint global sigue en 244 errores y 9 avisos preexistentes. Vista local: `http://localhost:5190/demo/restaurant?data=full`.

## Mesas: mejora visual en cambios-dario (25/09/2026)

- `cambios-dario` se avanzó por fast-forward desde `cb2d186` hasta `origin/main` `f427131` antes de este trabajo. Los cambios locales previos de Darío se protegieron con copia en `tmp/backup-before-main-sync-20260925` y stash; los conflictos de `AGENTS.md` y este documento se resolvieron conservando ambas versiones. No hubo commit ni push.
- `RestaurantTables` sigue siendo la única interfaz de Salón & Mesas compartida por producción, Studio y demo. Se retiró la tarjeta superior «+ Abrir mesa» porque cada mesa libre ya abre el mismo panel. Tarjetas más compactas muestran estado con texto e indicador, duración desde la hora de apertura, comensales y total; `bill_requested` ya existía y ahora se lee como «Cuenta solicitada». Resumen y filtros usan los datos existentes. Las reservas no muestran una hora inventada.
- El panel lateral conserva cliente, personas, pedido, notas, cancelación de unidades, impresión de comanda, reapertura de cuenta y cobro. Se clarificó que `submittedBatches` cuenta comandas **enviadas**, separadas del número de líneas de producto; se dio prioridad visual al total y a añadir producto. No se cambiaron modelos, backend, reglas financieras ni callbacks del flujo.
- QA manual en demo `full`: clic en mesa libre 2, apertura, añadir Limonada Bs 15, ver total, solicitar cuenta, cobrar por QR y verificar que vuelve a Libre; se comprobó el estado visual de cuenta solicitada y filtros en escritorio, tablet 768 px y móvil 390 px. El botón de impresión conserva su implementación previa, sin prueba física de impresora.
- Typecheck, `test:restaurant`, `test:cash`, `test:platform`, build:emulator y lint focal de `RestaurantTables.tsx` aprobaron. Lint global sigue fallando con 244 errores y 9 avisos ajenos al componente; también analiza artefactos de `tmp/firebase-emulators`. La URL local de revisión es `http://localhost:5190/demo/restaurant?data=full`.

## Instalación local de Darío (25/09/2026)

- Clonado desde GitHub en `C:/Users/Pc/Desktop/Proyectos Origin/pachax-platform`, commit inicial `cb2d186`; rama personal actual `cambios-dario`. La rama anterior `dario-dev` permanece local como referencia, sin trabajo exclusivo. `cambios-dario` se creó desde `origin/main` después de `git fetch --all --prune` y no sigue `origin/main` como upstream. Sin push ni despliegue.
- Node 22.23.3, npm 10.9.9 y Firebase CLI 15.31.0 instalados en `tmp/local-tools` (ignorado). Git 2.55.0 y Java 21 ya estaban disponibles. Frontend instalado con `npm ci --legacy-peer-deps` por resolución de peers opcionales @emnapi; Functions con `npm ci --prefix functions`. Ambos lockfiles intactos.
- `.env.local` creado desde `.env.example` con valores reales pendientes; desarrollo usa los valores ficticios ya documentados en `.env.emulator`. No se introdujeron secretos.
- Inicio automático local: `powershell -NoProfile -ExecutionPolicy RemoteSigned -File .\scripts\start-dario.ps1`. Verifica `cambios-dario`, consulta `origin/main`, exige que esté integrado, inicia los servicios y abre `http://localhost:5190/`. Los auxiliares versionados `scripts/start-local.ps1` y `scripts/prepare-demo.mjs` configuran el PATH solo del proceso y preparan la empresa demo. Studio en `/studio`, panel de emuladores en `http://localhost:4100`. Herramientas y logs en `tmp`. Los datos del emulador son temporales al detenerlo.
- La siembra documentada usa el esquema legado `restaurants/pachax` y no da acceso al login tenant actual. `scripts/prepare-demo.mjs` crea idempotentemente una empresa de distribución vacía para la cuenta demo administrativa mediante el callable existente, exclusivamente en `demo-pachax-platform`. Login y panel sincronizado comprobados en navegador. Los demás usuarios legacy no se migraron al esquema tenant.
- Aprobados: build:emulator (incluye TypeScript), plataforma 21, distribución 55, restaurante 10 (incluye caja), reportes, aislamiento multiempresa 21 y reglas/operaciones 56. Functions ejecutó con Node 22. Build normal bloqueado intencionalmente por las seis variables Firebase reales ausentes. Lint sobre src/tests/functions/scripts/firebase: 239 errores y 6 avisos heredados o generados; no corregidos para respetar el alcance sin cambios funcionales.
- Generados `dist`, `functions/generated`, reglas equivalentes y cachés/logs locales. No hay Prisma, migraciones SQL ni submódulos. Android/hardware no se compilaron ni validaron en esta instalación web. No se modificó lógica de aplicación ni configuración remota.
- Reglas permanentes de Darío incorporadas en `AGENTS.md` y prompt reutilizable en `docs/PROMPT-MAESTRO-DARIO.md`. La sincronización automática del script solo hace avance directo seguro; integraciones con commits propios o cambios locales se resuelven dentro de una tarea de Codex, conservando ambos lados y verificando pruebas. No se promete que el checkout esté actualizado sin una nueva consulta a GitHub.

## Checkpoint vigente: base común, routing de demos y Nightclub (25/09/2026)

Rama de integración `integrate/nightclub-routing-base`, creada desde `origin/main` en `cb2d186`. Esta sesión integra las correcciones recientes de Restaurante, corrige el cruce entre entrypoints públicos y añade la base independiente de Club nocturno / Lounge. No integra `feat/secure-tenant-onboarding`, no despliega Functions/Rules y no accede a `G:/pachax-comandero`.

### Restaurante integrado antes de construir Nightclub

Se integró `origin/feat/restaurant-next` hasta `071124f`, incluidos:

- `361bade`: sectores, mesas y floor manager.
- `52389e6`: consumo de inventario y snapshots de turno.
- `d6f037a`: stock de ingredientes visible en catálogo.
- `bb8e361`: CRM de clientes con `customerId` estable y acciones WhatsApp.
- `071124f`: consumo de recetas en gramos y mililitros.
- `54f71a4`: consumo de inventario pendiente al cobrar, integrado tras el segundo `git fetch` de cierre.

El merge fue limpio, sin conflictos. Se preservaron POS/mesa, cuentas, rondas, Caja, Historial, Reportes, `RestaurantExperience`, inventario, ledger, turnos, productos, clientes y datasets recientes.

### Bug de navegación pública resuelto

La causa quedó confirmada: `TemplateModeSelectorModal` llamaba `usePublicRouter.navigate()`, que usa `history.pushState()`, para abrir `/demo/*`. Esas rutas pertenecen a `demo.html`, mientras landing/login usan `index.html`; el cambio SPA mantenía montado `App.tsx`, que podía devolver `PublicLanding` en lugar de `DemoRuntime`.

- Se creó `navigateToDemo()` en `src/public/routing/demoNavigation.ts`, que usa `window.location.assign()` para cruzar al entrypoint real.
- `usePublicRouter` queda limitado a `/`, `/login`, `/register` y anclas del mismo entrypoint.
- Los accesos de Landing/ProductStage, TemplateShowcase, Login y el selector empty/full usan el registro canónico y la navegación de documento.
- DemoGallery, footer y accesos generales usan enlaces `<a href>` reales.
- Se corrigió además la superposición de las cuatro ventanas de ProductStage: los centros clicables ya no quedan interceptados por la tarjeta siguiente.

### Registro público único

`src/core/publicTemplates.ts` define para cada solución `id`, `businessType`, título, descripción corta, `demoPath`, `studioTemplateId` y estado. Alimenta Landing, Login/ProductStage, TemplateShowcase, DemoGallery, Register, Studio y resolución de rutas. Las rutas ya no se mantienen manualmente en cinco componentes.

Registro vigente:

- `restaurant` -> `restaurant_pos` -> `/demo/restaurant`.
- `distribution` -> `route_distribution` -> `/demo/distribution`.
- `retail` -> `gelateria_weight_cafe` -> `/demo/retail`.
- `nightclub` -> `nightclub_lounge` -> `/demo/nightclub`.

### Plantilla independiente Club nocturno / Lounge

- `BusinessType` y `BusinessTemplateRegistry` incorporan `nightclub_lounge` con capacidades de mesas, órdenes/cuentas, barra, caja, inventario, clientes, usuarios y reportes.
- `NightclubExperience` es la única interfaz canónica compartida por `NightclubDemo` y `NightclubApp`. No usa `RestaurantExperience` con flags.
- El flujo local inicial conserva una cuenta única por `tableId`: abrir mesa -> agregar varias rondas -> preparar en barra -> solicitar cuenta -> cobrar -> liberar mesa.
- Navegación prioriza Inicio, Salón, POS rápido, Cuentas abiertas, Barra/preparación, Inventario, Productos, Caja, Historial, Clientes, Usuarios, Reportes y Configuración.
- Zonas demo: General, VIP, Lounge, Barra y Terraza. Categorías: Botellas, Tragos/Cócteles, Cervezas, Mixers/Energizantes, Combos, Snacks y Cortesías.
- `createNightclubDataset('empty')` representa cinco zonas, mesas libres, turno cerrado y cero productos/cuentas/ventas. `full` incluye mesas activas, VIP, reserva, cuentas con varias rondas, comandas de barra, turno, clientes e inventario enlazados por IDs.
- Demo directa: `/demo/nightclub?data=empty` y `/demo/nightclub?data=full`.
- Studio: `/studio?template=nightclub`, con branding, rol, dataset y viewport mediante el mismo `NightclubExperience`.
- Routing productivo reconoce `businessType === 'nightclub_lounge'` y monta `NightclubApp`. Su adapter es temporal/local; no se afirma persistencia remota ni seguridad backend terminada.
- Roadmap de open tabs, división/reapertura de cuenta, reservas, floor plan, inventario, auditoría y preautorización futura en `docs/NIGHTCLUB-ROADMAP.md`.

### Vercel colaborativo verificado

- Proyecto: `pachax-app`.
- Git: `pachaxbo-commits/pachax-platform`.
- Framework/build/output: Vite, `npm run build`, `dist`.
- Production Branch: `main`, sin cambios.
- La integración Git mantiene Preview Deployments para ramas no productivas. Flujo documentado en `AGENTS.md`: branch -> push -> Pull Request -> Vercel Preview -> revisión -> merge.
- No se deshabilitó Vercel Authentication. Los previews protegidos requieren miembro del proyecto o shareable protected-preview link.

### Pruebas y QA de esta integración

- `npm run typecheck`: aprobado.
- `npm run test:restaurant`: 25/25.
- `npm run test:cash`: 1/1.
- `npm run test:nightclub`: 4/4.
- `npm run test:platform`: 24/24, incluidos registro público, targets de navegación y resolución Nightclub.
- `npm run test:distribution`: 55/55.
- `npm run build:emulator`: aprobado; conserva advertencias no bloqueantes de chunks grandes y Firebase Functions importado estática/dinámicamente.
- Navegador real en modo emulador: Landing -> Restaurante/Distribución/Retail/Nightclub -> empty/full cargó las ocho URLs correctas en `DemoRuntime`; ninguna volvió a `PublicLanding`.
- `/login` mostró el formulario y las cuatro soluciones; `/demo` mostró las cuatro demos; `/demo/nightclub` funcionó pegando URL; `/studio?template=nightclub` montó `NightclubExperience` dentro del iframe. Sin errores de consola detectados.

### Pendientes reales después de esta base

- Diseño visual profundo de Nightclub por Helmy dentro de sus carpetas propias.
- Rediseño/correcciones de Restaurante por Dario sin modificar Nightclub.
- Persistencia backend real de Nightclub: paths tenant, roles, Rules/Functions, idempotencia, auditoría y aislamiento A/B/C.
- Open tabs sin mesa, división/reapertura autorizada, reservas avanzadas, floor plan gráfico y procesamiento de preautorizaciones.
- Consolidación productiva de `QuickRetailExperience` para Comercio / Venta rápida.
- Rediseño editorial definitivo de las tarjetas públicas con arte por industria.

Los checkpoints inferiores se conservan como historial. Si contradicen este bloque, este checkpoint superior describe el estado vigente.

## Clientes Restaurante (24/09/2026, feat/restaurant-next)

- `RestaurantCustomers` pasó de una lista calculada por nombre a un CRM ligero dentro de la experiencia canónica. La demo persiste clientes en `pachax:restaurant-demo:operations:v2:customers:v1`; los pedidos antiguos con nombre se migran a contactos sin teléfono, sin inventar datos. Restablecer demo limpia esta clave con las demás.
- Los clientes nuevos tienen ID estable, teléfono normalizado con código de país, nombre, apellido y campos opcionales. Mesas permite seleccionarlos o crearlos con nombre y teléfono sin salir de la cuenta; POS también permite seleccionarlos. Las órdenes nuevas guardan `customerId` y snapshots de nombre/teléfono. Pedidos legacy se relacionan por teléfono normalizado o, únicamente cuando carecen de teléfono, por nombre de contacto migrado.
- Visitas, última visita y total consumido derivan de órdenes pagadas no canceladas. Editar el teléfono no pierde historial vinculado por ID. El WhatsApp visible usa `wa.me` con saludo/reserva prellenados, sin envío automático ni API paga. Roles owner/admin/team editan, archivan y ven historial; cashier/waiter crean, buscan y abren WhatsApp. Archivar es lógico y conserva órdenes. La producción todavía requiere un repositorio tenant y permisos de escritura reales; su adaptador actual no persiste clientes.
- QA en origen demo aislado `127.0.0.1:5193`: crear cliente, bloquear teléfono duplicado, crear otro desde Mesa 2, asociarlo a orden #045, vender y cobrar Bs 58, ver 1 visita/Bs 58 en Clientes, editar teléfono y conservar historial. `test:restaurant` cubre normalización, URL WhatsApp, enlace legacy e historial por ID. Typecheck, las pruebas de Restaurante/Caja/Plataforma/Distribución y `build:emulator` aprobaron. El lint focal de los archivos nuevos y conectores de Restaurante aprobó; `CajaView` y el lint global aún tienen errores heredados (243 errores/6 avisos en global). `npm run build` normal sigue bloqueado por las variables Firebase ausentes del nuevo proyecto; no se modificó backend.

## Integración Restaurante + experiencia pública (24/09/2026)

- Rama de integración `integrate/restaurant-public-studio`, iniciada en `origin/main` (`a3603ec`). Se integró primero `feat/restaurant-next` y luego `feat/codex-premium-public-redesign`. Los conflictos de `RestaurantDemo.tsx` y este documento se resolvieron conservando el motor operativo nuevo y la historia de ambas ramas.
- Restaurante mantiene `RestaurantExperience` como vista única: producción usa su adaptador; Studio usa `StudioShell` → iframe `/demo/restaurant?embed=studio` → `DemoRuntime` → `RestaurantDemo` → `RestaurantExperience`. Studio sincroniza rol, nombre, logo, colores y dataset por `PACHAX_STUDIO_SYNC`.
- El dataset `empty` arranca con 12 mesas disponibles, turno cerrado, sin productos ni pedidos. `full` usa catálogo, recetas e insumos, 4 mesas ocupadas, lotes KDS, una venta histórica pagada y turno abierto. Las órdenes y mesas se enlazan por `tableId`/`activeOrderId`; el total de la venta pagada y el efectivo del turno derivan de la misma orden. La demo persiste sobre el esquema v2, reconcilia el legado y limpia todas las claves locales de Restaurante al cambiar dataset o restablecer.
- Las tres previews públicas se rehacieron como ventanas claras y compactas del producto; toman nombres, cifras y estados de las factories `full`. Se conservan hero y login editoriales, selector `empty/full` y vitrina única. Se corrigieron afirmaciones públicas de multiempresa aún no validada.
- QA de navegador local en `dev:emulator`: landing y login de escritorio; login/registro a 360 y 390 px sin desborde horizontal; seis rutas `/demo/{restaurant,distribution,retail}?data={empty,full}` sin errores de consola; Studio con iframe canónico; Restaurante vacío: abrir turno, crear producto, verlo en TODOS, enviarlo desde POS a Mesa 2 y ver la misma cuenta. Reinicio de full devolvió la cuenta de Bs 154 de prueba a Bs 146 original. En full, el cobro de Mesa 3 por Bs 108 la liberó; KDS, Historial, Caja y Reportes mostraron la misma venta. Se corrigió el `shiftId` ausente de las órdenes iniciales (Caja pasó de Bs 58 a Bs 166 tras el cobro) y el formato horario de mesas que aparecía como `Invalid Date`. La impresión física y el backend tenant no se probaron en esta integración.
- `npm run typecheck`, `npm run test:restaurant` (10), `npm run test:cash` (1), `npm run test:platform` (21), `npm run test:distribution` (55) y `npm run build:emulator` aprobaron. `test:restaurant-cash` no existe; el equivalente es `test:cash`. El build de producción requiere variables Firebase del nuevo proyecto. Queda pendiente validación de hardware y servicios reales antes del despliegue. `feat/secure-tenant-onboarding` y `feat/platform-security-backend` permanecen aisladas.

Las secciones históricas siguientes describen estados de sus respectivas fechas. En particular, las previews oscuras, las cuatro mesas del fixture viejo y las afirmaciones de multiempresa del checkpoint público del 22/09 fueron sustituidas por este estado integrado.

## Restaurante: pagos combinados y base de recetas/inventario (22/09/2026)

- `RestaurantExperience` sigue siendo la única experiencia visual para producción, Studio y demo; los adaptadores mantienen separados los datos y efectos.
- Mesas conserva el selector múltiple con cantidad y observación y añade el acceso directo `+ Abrir mesa`.
- El cobro acepta efectivo, QR, tarjeta y pago dividido. La suma dividida debe coincidir con el total y el cambio se calcula solo sobre la parte en efectivo.
- El catálogo compartido admite metadatos opcionales de restaurante: tipo, unidad base, stock, mínimo, costo, proveedor y receta.
- `restaurantEngine.ts` calcula pagos, costo teórico y consumo de inventario. Cada tanda usa `command:{orderId}:{batchId}` como clave idempotente para descontar stock una sola vez.
- El adaptador demo persiste los movimientos localmente y deja los contratos listos para un repositorio Firebase posterior.
- Usuarios de Restaurante usa ahora tarjetas y jerarquía visual coherentes con Distribución, roles canónicos (`owner`, `admin`, `cashier`, `waiter`, `kitchen`), creación local y registro automático de entrada/salida. La asistencia se guarda en el adaptador local y queda preparada para sustituirse por repositorio.
- CRUD local añadido a Restaurante sin cambiar su experiencia canónica: Usuarios permite crear, editar, activar y eliminar con confirmación; Productos permite ver, crear, editar y eliminar conservando relaciones de recetas/inventario; Inventario permite categorías, unidades, filtros, stock mínimo, estados calculados y eliminación protegida de insumos de recetas.
- Caja / Turnos incorpora `cashEngine.ts`, una fuente única de cálculo para ventas por método, movimientos manuales, efectivo esperado y diferencia. Los movimientos y cierres se persisten localmente por turno; QR/tarjeta aparecen en ventas, pero no alteran el efectivo físico esperado. El arqueo requiere efectivo contado y bloquea el cierre si hay cuentas abiertas.

## Checkpoint vigente: PACHAX Premium Public Experience (22/09/2026)
## Avance de rediseño público editorial (22/09/2026)

Rama aislada `feat/codex-premium-public-redesign`, creada desde `origin/feat/public-template-showcase` (`6d7d953`). Se reemplazó el hero centrado por una composición oscura asimétrica con tres ventanas seleccionables de Restaurante, Distribución y Comercio. La sección de plantillas usa filas editoriales con vistas amplias; cada selección conserva el modal y los parámetros `?data=empty|full`. El login ahora ocupa la pantalla en un split oscuro/marfil con las tres vistas de producto y formulario compacto; en móvil se prioriza el formulario. El registro recibió ajustes visuales sin conectar onboarding. Se eliminó el badge decorativo del header.

Se preservaron `src/demo/datasets/**`, DemoRuntime, Studio, motores de dominio, Auth y backend seguro. El modal conserva Escape y añade ciclo de foco y restauración. Verificados `npm run typecheck`, `npm run test:platform` (20/20), `npm run test:distribution` (55/55) y `npm run build:emulator`. `npm run build` requiere la configuración Firebase del nuevo proyecto y falla explícitamente sin ella. Revisión visual en navegador local: `/`, `/login`, `/register`; rutas `/demo` y las tres demos con `?data=full` cargan con sus controles de dataset. Pendiente: revisar paridad de previews cuando llegue Restaurant Next; no mezclar la rama paralela. No se desplegó ni modificó main.


## Checkpoint vigente: TemplateShowcaseSection y Arquitectura Dual de Datasets (22/09/2026)

Rama `feat/public-template-showcase`. Se implementó la vitrina protagonista de plantillas (`<TemplateShowcaseSection />`) reemplazando funcionalmente a `SolutionsExplorer` en la experiencia pública (`/`). Incorpora dirección de arte premium (Deep Slate `#0B1F2A`, Petroleum `#1F3B4D`, Ivory `#FAF9F6`, Controlled Azure `#2F7DD7`, Amber `#E0A24A`, tipografía editorial y microinteracciones) junto con la arquitectura de exploración dual por plantilla: **Empezar desde cero (`?data=empty`)** vs **Ver negocio completo (`?data=full`)**.

### Realizado en esta fase

1. **Arquitectura de Datasets Inmutables (`src/demo/datasets/`)**:
   - `types.ts`: Definición de `DemoDatasetMode = 'empty' | 'full'` y los tipos canónicos de dataset para Restaurante (`RestaurantDataset`), Distribución (`DistributionDataset`) y Comercio (`RetailDataset`).
   - `restaurant/restaurantDatasets.ts`:
     - `createEmptyRestaurantDataset()`: Empresa vacía recién configurada con 4 mesas en estado disponible (`available`), 0 productos en catálogo, 0 pedidos y turno no abierto (`null`).
     - `createFullRestaurantDataset()`: Catálogo gastronómico completo con imágenes reales de comida y categorías (Bebidas, Platos Fuertes, Postres, etc.), mesas distribuidas en los 4 estados canónicos reales (`available`, `occupied`, `reserved`, `bill_requested`), pedidos activos con comanda KDS en lote #2 ("En preparación") y turno de caja abierto (T-04).
   - `distribution/distributionDatasets.ts`:
     - `createEmptyDistributionDataset()`: Almacén Central + Ruta Principal, 0 productos, 0 despachos, 0 entregas y 0 cobranzas.
     - `createFullDistributionDataset()`: Respeta con total fidelidad las cifras y tests del motor operativo `distributionEngine.ts`: Viena 25 kg cargados (20 kg inicial + 5 kg aumento), 6 kg vendidos, 18.5 kg retorno físico (variance de -0.5 kg `FALTANTE`), ventas efectivo Bs 288, cobranzas Bs 100, gastos Bs 20 $\rightarrow$ efectivo esperado a rendir Bs 368 (`paymentKind: 'mixed'`).
   - `retail/retailDatasets.ts`:
     - `createEmptyRetailDataset()`: 0 productos, 0 ventas.
     - `createFullRetailDataset()`: Productos a peso (Helado artesanal 325 g @ Bs 60/kg = Bs 19.50) y productos por unidad (Café Latte, Croissant), tickets emitidos y efectivo con vuelto.
   - **Factories inmutables**: Se utilizan funciones factory que devuelven clones nuevos en cada invocación, garantizando que el reinicio de demo o mutaciones de prueba no contaminen singletons.

2. **Adaptación de Demos Canónicas y Runtime**:
   - `RestaurantDemo.tsx`: Acepta `datasetMode` y `resetKey`. Se eliminaron referencias obsoletas a `savedOrders` delegando directamente al estado sincronizado de `orders`.
   - `DistributionDemo.tsx`: Acepta `datasetMode` y `resetKey`, suministrando el dataset correspondiente a la capa canónica `DistributionExperience`.
   - `QuickRetailDemo.tsx`: Acepta `datasetMode` y `resetKey`, inicializando catálogo y ventas limpiamente.
   - `DemoRuntime.tsx`:
     - Control central de `datasetMode`: lee `?data=empty` o `?data=full` desde URL y escucha eventos `PACHAX_STUDIO_SYNC.payload.datasetMode`.
     - Barra de control superior discreta en demos públicas: permite alternar entre `Empezar desde cero` y `Ver negocio completo`, además de incluir botón accesible de **Restablecer demo** (`resetKey`).
   - `StudioShell.tsx`:
     - Incorpora selector de dataset `[Vacío | Completo]` en la barra superior de Studio, propagándolo por iframe query param y por `postMessage`.

3. **Mini Previews Ligeras de Landing (`src/public/landing/previews/`)**:
   - `TemplatePreviewRestaurant.tsx`: Vista visual de salón con mesas en estados reales (`Libre`, `Ocupada`, `Reserva`, `Por cerrarse`), ticket de comanda activa, KDS en preparación (12m) y arqueo de turno T-04.
   - `TemplatePreviewDistribution.tsx`: Visualización de carga física (25 kg cargados, 6 kg entregados, 18.5 kg retorno, 0.5 kg faltante) y cuadratura de caja (Bs 368 a rendir).
   - `TemplatePreviewRetail.tsx`: Balanza digital conectada (325 g @ Bs 60/kg = Bs 19.50) con desglose de ticket (Bs 51.50) y pago con vuelto (Bs 8.50).
   - **Principio canónico**: Son componentes puramente visuales y ligeros, sin lógica duplicada ni cuartas implementaciones, alimentados por los mismos datos conceptuales de los datasets canónicos.

4. **Vitrina Protagonista de Selección (`src/public/landing/`)**:
   - `TemplateShowcaseSection.tsx`: Reemplaza a `SolutionsExplorer` en `PublicLanding.tsx`. Encabezado con badge editorial, grilla responsive de 3 columnas para las tarjetas canónicas y panel complementario para proyectos especiales a medida.
   - `TemplateShowcaseCard.tsx`: Tarjeta interactiva con acento cromático contextual, preview integrada, features clave y CTA de exploración.
   - `TemplateModeSelectorModal.tsx`: Diálogo modal accesible que presenta con total claridad las dos alternativas al hacer clic en cualquier plantilla: *Empezar desde cero* (`/demo/{slug}?data=empty`) y *Ver negocio completo* (`/demo/{slug}?data=full`).
   - Preserva la funcionalidad del formulario de requerimientos a medida con contacto honesto vía WhatsApp y portapapeles.

5. **Verificaciones y Pruebas**:
   - `npm run typecheck`: 0 errores.
   - `npm run test:platform`: 20/20 aprobadas.
   - `npm run test:distribution`: 55/55 aprobadas.
   - `npm run build`: Build de Vite completado exitosamente sin warnings bloqueantes.
   - Working tree limpio en la rama `feat/public-template-showcase`. No se hizo merge a `main`.

---

## Checkpoint anterior: PACHAX Premium Public Experience (22/09/2026)


Rama `feat/premium-public-experience`. Se transformó la entrada comercial y pública de PACHAX en una experiencia SaaS premium, adaptable, visualmente coherente y de alta conversión, manteniendo intactas las capas canónicas operativas y la lógica Firebase.

### Definición de Identidad y Branding
- **Branding institucional PACHAX = pendiente de definición**: no se inventó un isotipo, símbolo ni monograma definitivo.
- Se encapsuló la representación de marca exclusivamente en el componente `src/public/components/BrandMark.tsx` (wordmark tipográfico con composición editorial, tracking y variantes light/dark).
- Todas las vistas públicas (`LandingHeader`, `PublicLoginView`, `PublicRegisterView`, `DemoGallery`, `LandingFooter`) consumen centralmente `<BrandMark />`, permitiendo que en el futuro sea reemplazado por `<PachaxLogo />` en un único punto sin rediseñar las páginas.

### Realizado y Ajustado en esta fase

1. **Landing Comercial Premium (`/`)**:
   - `LandingHeader`: Navegación fija con backdrop blur, enlaces a Producto, Soluciones, Personalización y Demos, y botones dinámicos para login o acceso al sistema si el usuario ya está autenticado. Sin referencias a `/studio`.
   - `LandingHero`: Copy riguroso y honesto (*"Tu negocio. Tu forma de trabajar. Un solo sistema."*) sin métricas no demostrables ni claims falsos.
   - `HeroProductShowcase`: Vitrina de producto viva con tres paneles interactivos que alternan entre Restaurante (mesas, comanda KDS, turno), Distribución (carga física, variance, cobranza de cartera) y Comercio (balanza digital en gramos, carrito mixto, cobro QR/efectivo).
   - `SolutionsExplorer` (*Encuentra tu PACHAX*): Selector interactivo para las 3 plantillas canónicas (`restaurant_pos`, `route_distribution`, `gelateria_weight_cafe`) con CTAs directos para probar demo o iniciar registro, más la 4ta opción *Necesito algo diferente* con formulario de requerimientos a medida y adaptador honesto de contacto (`src/public/config/publicContact.ts` con WhatsApp y copia de solicitud al portapapeles, sin falsa persistencia en base de datos).
   - `BrandingPreviewSection`: Demostración interactiva de cómo PACHAX adapta nombre y colores corporativos para el cliente.
   - `OperationsFeatures`: Pilares técnicos de resiliencia contextualizados por caso de uso (offline en ruta, impresión térmica 58/80mm en cocina y móvil, auditoría ciega de caja, balanza digital en mostrador, multiempresa estricto).
   - `LandingFooter`: Pie de página institucional completo y limpio, sin enlaces a `/studio` ni páginas legales fantasma no existentes.

2. **Inicio de Sesión Rediseñado (`/login`)**:
   - Implementado `src/public/auth/PublicLoginView.tsx`.
   - Conserva al 100% la lógica Firebase existente (`auth.signIn`, estados `isLoading` y `error`).
   - En móvil: formulario ultrarrápido y táctil sin distracciones visuales.
   - En desktop: split editorial elegante con vitrina de confianza y seguridad a la izquierda y tarjeta de acceso a la derecha.

3. **Onboarding Visual Guiado y Alineado al Backend (`/register`)**:
   - Implementado `src/public/register/PublicRegisterView.tsx` con flujo en 5 pasos: Cuenta $\rightarrow$ Empresa $\rightarrow$ Plantilla $\rightarrow$ Marca $\rightarrow$ Revisión.
   - Eliminado campo manual de sucursal (`branchName`), alineándose al contrato backend de onboarding que autogenera la sucursal principal (`branches/main`).
   - Paso 5 honesto: muestra la revisión previa con botón "Crear mi empresa" provisionalmente inactivo y aclaración explícita de que la conexión directa al backend de registro se integrará en la siguiente fase.
   - Preselecciona automáticamente la plantilla si se accede con `/register?template=restaurant_pos`, etc.
   - Cero escrituras directas a Firestore o creación simulada de tenants.

4. **Enrutamiento Público y Desacople de Firebase en Web (`App.tsx`)**:
   - `usePublicRouter`: Hook liviano de enrutamiento del lado del cliente sincronizado con History API y scroll a anclas.
   - `App.tsx`: Las rutas públicas `/` y `/register` se muestran en web sin requerir configuración previa de Firebase. La vista `/login` y los entornos operativos mantienen intacta su validación estricta de Firebase.
   - En aplicación nativa instalada (`Capacitor.isNativePlatform()`), los usuarios operativos van directamente al login/sistema.
   - `DemoGallery`: Desvinculada de `/studio`, enlazando limpiamente de regreso a `/`.

5. **Verificación y Pruebas**:
   - `npm run typecheck`: 0 errores de TypeScript.
   - `npm run test:platform`: 20/20 pasadas.
   - `npm run test:distribution`: 55/55 pasadas.
   - `npm run build`: Éxito en 3.37s con chunks optimizados por Vite.

## Checkpoint previo: Arquitectura Canónica de Restaurante e Integración con PACHAX Studio (22/09/2026)

Rama `fix/restaurant-canonical-preview`. Se aplicó el principio de **Single Canonical Template Experience** a Restaurante (`restaurant_pos`), igualando la arquitectura canónica previamente implementada en Producción y distribución.

### Realizado en esta fase

1. **Capa Canónica de Restaurante (`RestaurantExperience`)**:
   - Se creó `src/modules/restaurant/views/RestaurantExperience.tsx` como la única capa visual compartida y canónica.
   - Header responsive: logo de empresa personalizable (`logoUrl`), nombre de la empresa, indicador interactivo de turno (abierto/cerrado), usuario, rol activo y botón de cerrar sesión.
   - Navegación responsive estandarizada:
     - Desktop (`md:flex` a >=768px): barra lateral de 56 unidades (`w-56`) con acceso a los 14 módulos canónicos permitidos según el rol del usuario, estilizada con tokens `--primary`, `--primary-soft` y `--primary-hover`.
     - Mobile (`md:hidden` a <768px): barra inferior `BottomNav` fija con 3 o 4 accesos directos prioritarios por rol (ej. POS, Pedidos, Mesas o Cocina) más botón modal de "Más opciones" para los restantes módulos.
     - Diálogo de confirmación accesible para cerrar sesión.
   - Contenedor canónico modular: renderiza los 14 módulos operativos (`dashboard`, `pos`, `orders`, `tables`, `kitchen`, `history`, `cash`, `inventory`, `products`, `customers`, `users`, `reports`, `settings`, `printers`).

2. **Entrada Productiva de Restaurante (`RestaurantApp`)**:
   - Creado `src/modules/restaurant/views/RestaurantApp.tsx`.
   - Aplica el tema de Restaurante (`applyTenantTheme`) y delega la presentación a `RestaurantExperience`.

3. **Adaptador de Demo y Studio (`RestaurantDemo`)**:
   - Refactorizado `src/demo/restaurant/RestaurantDemo.tsx` para actuar estrictamente como adaptador de estado y mock data local hacia `RestaurantExperience`.
   - **Preservación total del trabajo previo**: conserva el 100% de la lógica de turnos (`Shift`), ciclo de vida de mesas (`RestaurantTable`), comandas por lotes con impresión (`submittedBatches`), pagos, eventos de auditoría y persistencia `localStorage`.
   - Eliminada por completo la barra de navegación horizontal paralela y duplicada.

4. **Conexión Productiva Estricta en `src/App.tsx`**:
   - Se utiliza `getActiveTenant()?.businessType` (origen canónico `restaurant_pos`, `route_distribution`, `gelateria_weight_cafe`).
   - Evita la colisión provocada por el adapter legacy de `authStore.ts` (que mapea todo lo que no sea distribución a `restaurant`).
   - Mapeo productivo:
     - `restaurant_pos` -> `RestaurantApp`
     - `route_distribution` -> `DistributionShell` / `DistributionApp`
     - `gelateria_weight_cafe` u otras plantillas -> `UnauthorizedView` ("La plantilla de esta empresa todavía no tiene una interfaz operativa habilitada.") hasta implementar `QuickRetailExperience`.

5. **Sincronización en Tiempo Real de Branding en Studio y Demos**:
   - `DemoRuntime.tsx` propaga `branding.logoUrl` y `branding.companyName` a `RestaurantDemo`.
   - Los cambios de logo y nombre en `BrandingDrawer` se reflejan de inmediato en el iframe del simulador responsive.

6. **Verificación y Pruebas**:
   - `npm run typecheck`: 0 errores.
   - `npm run test:platform`: 20/20 aprobadas.
   - `npm run test:distribution`: 55/55 aprobadas.
   - `npm run build`: bundle generado exitosamente (incluye chunk optimizado `RestaurantExperience-*.js`).

## Checkpoint vigente: PACHAX Studio Canónico e Integración Canónica de Distribución (22/09/2026)

Rama `fix/studio-canonical-preview`. Se refactorizó la arquitectura de PACHAX Studio para convertirlo en un visor fiel de las interfaces canónicas reales, eliminando implementaciones visuales paralelas y garantizando paridad 1:1.

### Realizado en esta fase

1. **Capa Canónica de Distribución (`DistributionExperience`)**:
   - Se extrajo `src/modules/distribution/views/DistributionExperience.tsx` como el único componente presentacional compartido.
   - `DistributionApp.tsx` (producción) conserva sus hooks reales (`useDistributionData`, `useSyncStatus`, `useBackButtonBridge`) y delega el renderizado a `DistributionExperience`.
   - `DistributionDemo.tsx` (Studio / Demos) inyecta `previewData`, estado de sincronización mockeado y sesión simulada directamente a `DistributionExperience`, sin llamar hooks ni repositorios productivos.
   - **Paridad absoluta**: Mismo header, misma barra lateral en desktop (`md:flex`), mismo `BottomNav` en móvil, mismo modal de "Más opciones", y mismos componentes operativos.

2. **Simulador Responsive con Iframe Aislado**:
   - Se reemplazó el contenedor `div` por un `<iframe>` aislado cuyas dimensiones físicas activan de manera auténtica las media queries CSS y breakpoints de Tailwind (`sm:`, `md:`):
     - `360×800` (Mobile compacto): activa BottomNav móvil, oculta sidebar de escritorio.
     - `390×844` (Mobile estándar): vista móvil estándar.
     - `768×1024` (Tablet): activa el breakpoint `md:` de forma natural (muestra sidebar lateral, oculta BottomNav).
     - `1366×768` (Laptop / Desktop compacto).
     - `Responsive`: 100% del espacio disponible.
   - Sin hacks de `transform: scale()` ni zoom que alteren el cálculo responsive.

3. **Comunicación Segura Studio ↔ Preview**:
   - Puente `postMessage` bidireccional con validación de origen (`window.location.origin`).
   - El iframe emite `PACHAX_PREVIEW_READY` al montarse, y StudioShell sincroniza en tiempo real rol (`PACHAX_STUDIO_SYNC`) y branding sin recargas forzadas del iframe.

4. **Branding Unificado y Carga de Logo Local**:
   - Se unificó el sistema de diseño sobre las variables canónicas de la aplicación: `--primary`, `--primary-hover`, `--primary-soft`, `--accent`, `--accent-soft`, `--background`, `--surface`, `--sidebar`.
   - `BrandingDrawer` incorpora la carga de **Logo de empresa** exclusivamente para formatos PNG, JPEG y WebP (máx. 300 KB), almacenado localmente en `localStorage` sin subir nada a Firebase.
   - La cabecera canónica muestra el logo y nombre de la empresa del cliente, con un discreto "Powered by PACHAX" secundario. Fallback seguro a `/brand/pachax-logo.png` si no se especifica logo.

5. **Patrón Arquitectónico para Próximas Plantillas**:
   ```
   interfaz real Restaurante / Comercio
          ↑
   datos reales / mock adapter
          ↑
   producción / Studio / demo pública
   ```
   - **Restaurante**: No fue modificado en esta fase (desarrollo paralelo en otra rama). Cuando se integre, adoptará este mismo patrón de extracción presentacional.
   - **Comercio / Venta rápida**: Se migrará a este patrón en su turno.

### Verificaciones y pruebas
- `npm run typecheck`: Aprobado (0 errores).
- `npm run test:platform`: 20/20 comprobaciones aprobadas.
- `npm run test:distribution`: 55/55 pruebas del motor de distribución aprobadas.
- `npm run build`: Compilación limpia de producción en 5.14s.
- Motores de negocio, repositorios, Firebase, Auth, Firestore Rules y Functions 100% intactos.
- Rama: `fix/studio-canonical-preview` (sin merge a `main`).

---

## Checkpoint anterior: PACHAX Studio & Demos Desacopladas (22/09/2026)

### Realizado en esta fase

1. **Entorno PACHAX Studio (`src/studio/`)**:
   - Acceso independiente mediante `npm run studio` o ruta `/studio` (`studio.html`).
   - Funciona localmente sin `.env.local` ni configuración remota.
   - Portada profesional con tres tarjetas: *Restaurante*, *Producción y distribución*, y *Comercio / Venta rápida*.
   - **Modo Equipo**: seleccionado por defecto con acceso completo a todos los módulos sin requerir autenticación ni cambio de usuario.
   - **Simular rol**: selector opcional por plantilla (Restaurante: Dueño, Admin, Caja, Mesero, Cocina, Inventario; Distribución: Admin, Almacén, Distribuidor; Comercio: Dueño, Admin, Caja, Ventas, Inventario).
   - **Simulador de viewports**: selector interactivo para pantallas móviles (360×800, 390×844), tablet (768×1024), laptop (1366×768) y escritorio.
   - **Personalización de Empresa (Branding)**: panel flotante en tiempo real con tokens visuales CSS (`--studio-primary`, `--studio-sidebar`, `--studio-accent`, `--studio-bg`, etc.), adaptable al formato canónico `Tenant.branding` y persistido localmente sin tocar Firebase.

2. **Demos Desacopladas (`src/demo/`)**:
   - Arquitectura separada: las plantillas y demos no dependen de `StudioShell`.
   - **Rutas públicas disponibles**: `/demo` (galería de las 3 soluciones), `/demo/restaurant` (Bistró Demo), `/demo/distribution` (Distribuidora Demo), `/demo/retail` (Amapola Demo).
   - Demos públicas limpias sin controles de desarrollo ni selector de viewport, con aviso discreto de *Demostración con datos ficticios* y botón CTA *Quiero una solución para mi negocio*.

3. **Plantillas integradas**:
   - **Restaurante (Bistró Demo)**: 14 módulos operativos con mock data (Inicio, POS/Caja, Pedidos, Mesas con plano de salón, Cocina KDS, Historial, Caja/Turnos, Inventario, Productos, Clientes, Usuarios, Reportes, Configuración, Impresoras térmicas). Desacoplado de Firebase mediante wrappers locales.
   - **Producción y distribución (Distribuidora Demo)**: Los 17 accesos completos navegables desde Modo Equipo reutilizando `previewData` y vistas de distribución sin alterar lógica financiera ni de inventario.
   - **Comercio / Venta rápida (Amapola Demo)**: Venta combinada en un mismo carrito de productos por peso (gramos) y por unidad. Reutilización estricta de `src/core/sales.ts` (`createSaleLine`, `saleTotal`, `validatePayments`, `cashClosure`). Módulos de inicio, POS, ventas, caja, inventario en gramos/unidades, productos, clientes, usuarios, reportes y configuración.
   - Contratos intactos: nombre visible *Comercio / Venta rápida*, manteniendo el ID técnico interno `gelateria_weight_cafe`.

4. **Compatibilidad y Protección Vercel**:
   - Flag `VITE_ENABLE_TEAM_STUDIO`: activo en local/dev y en Vercel Preview (`VITE_ENABLE_TEAM_STUDIO=true`), bloqueado en Production. Las rutas `/demo/...` permanecen públicas con mocks.
   - Rewrites en `vercel.json` y middleware dev en `vite.config.ts` para `/studio` y `/demo`.
   - `docs/TEAM-SETUP.md` actualizado para clonar desde `main` y utilizar `npm run studio`.

### Verificaciones y pruebas
- `npm run typecheck`: Aprobado (0 errores).
- `npm run test:platform`: 20/20 comprobaciones aprobadas.
- `npm run test:distribution`: 55/55 pruebas del motor de distribución aprobadas.
- `npm run build`: Generación correcta de artefactos `dist/index.html`, `dist/studio.html`, `dist/demo.html`, `dist/preview.html`.
- Reglas, Auth, Cloud Functions y Firestore Rules sin modificaciones.

---

## Checkpoint anterior: núcleo multiempresa (22/09/2026)

Rama `codex/pachax-platform`. El checkpoint solicitado quedó limitado a contexto activo, paths tenant, Functions, Rules y aislamiento A/B/C. **No continuar todavía con onboarding, `/platform`, Support View, conexión operativa de templates ni UI hasta nueva indicación.** No hubo merge, push, despliegue, Firebase real ni acceso a `G:/pachax-comandero`.

### Núcleo terminado

- Auth resuelve todas las memberships activas mediante `tenantGateway`; una cuenta puede pertenecer a varias empresas. La selección persistida y el perfil cacheado usan claves separadas por `uid + tenantId`.
- `ActiveTenantContext` es la fuente única de tenant, membership, rol, permisos, businessType, template, branding, branch y route. Cambiar empresa limpia contexto y repositorios antes de exponer el siguiente tenant.
- Distribución usa `tenants/{tenantId}/dist*`; la cola incluye `tenantId` y `branchId`. Los documentos producidos por Functions conservan el scope tenant. El adapter legacy `restaurants/pachax` permanece únicamente para las pruebas y consumidores históricos, con TODO explícito.
- `users/{uid}` contiene perfil global y `users/{uid}/tenantLinks/{tenantId}` permite descubrir memberships; los permisos efectivos viven en `tenants/{tenantId}/members/{uid}` y roles tenant.
- `tenantGateway` crea tenants de forma idempotente, lista/selecciona memberships, actualiza configuración y administra usuarios internos. Todas las mutaciones vuelven a verificar membership, estado, permiso, capability y tenant en servidor.
- Los triggers tenant de operaciones, créditos, clientes y mantenimiento apuntan a `tenants/{tenantId}`. Una operación valida actor, empresa, branch, tipo de negocio, permiso y estado antes de mutar inventario o finanzas.
- Firestore Rules bloquea escrituras directas de perfiles, memberships, roles y tenant; autoriza por membership activa, rol/permisos, branch y route. Las rutas Platform permanecen cerradas; su autorización real está pendiente.

### Evidencia del checkpoint

- `npm run test:tenant-core`: 21 comprobaciones aprobadas desde emuladores limpios `demo-pachax-platform` con Auth, Firestore y Functions. Crea Restaurante A, Distribuidora B y Heladería C; cada owner lee solo su tenant; actor A no muta B; miembro desactivado no lee; distribuidor lee su ruta y no otra; caja no lista/crea memberships; owner crea un usuario mediante callable; una operación tenant se confirma y conserva `tenantId`.
- La misma prueba se repitió con Functions ejecutándose en Node `22.23.2`: 21/21 aprobadas.
- Pruebas unitarias con Node 22: 20/20 de core/entorno/dominio y 55/55 de distribución. Suite legacy de reglas/operaciones: 56/56 con Node 22. Typecheck y build de emulador aprobados.
- ESLint global continúa con deuda heredada; el barrido focalizado también encuentra reglas React/lint anteriores en archivos de distribución no originadas por esta fase. No se declara lint global limpio.

### Pendiente después del checkpoint

- Autorización Platform server-side, bootstrap del primer Platform owner, Support View/read-only/elevación/auditoría Platform.
- Onboarding y selector visual de empresa; `/platform`; conexión operativa de `restaurant_pos` y `gelateria_weight_cafe`.
- Migrar los repositorios históricos de restaurante que todavía conservan `restaurantId`/`restaurants/*`; retirar el adapter y entrypoints `restaurants/pachax` solo después de migrar y repetir su suite.
- Storage de branding, índices finales, pruebas Android de este cambio y QA visual. Storage sigue fail-closed.

## Estado anterior y requisitos de referencia (21/09/2026)

Los documentos completos del propietario están conservados en docs/requirements/2026-09-21-producto.md y docs/requirements/2026-09-21-platform.md. **Reemplazan el orden anterior de esperar Firebase antes de desarrollar:** se autoriza avanzar localmente con la plataforma SaaS y consola interna, sin desplegar ni conectar recursos remotos. No pedir nuevamente autorización para continuar esas tareas. No están terminadas.

Rama: codex/pachax-platform, creada desde main limpio. Sin remoto ni proyecto Firebase seleccionado. No se accedió ni modificó G:/pachax-comandero; no hubo push, despliegue ni escrituras remotas. Toda escritura de pruebas fue a demo-pachax-platform.

### Realizado

- Auditoría inicial de conexiones, stack, Auth, módulos y mapa semántico restaurantId en docs/AUDITORIA-PLATAFORMA.md.
- Validación pura de Firebase compartida por Vite y runtime: producción sin configuración completa falla explícitamente; configuración parcial también falla en desarrollo; emuladores solo aceptan demo-pachax-platform; proyecto demo sin emuladores rechazado. `npm run build:emulator` permite compilar el artefacto aislado. `npm run build` sin variables debe fallar intencionalmente.
- Storage helper apunta al puerto 9295 en modo emulador. firebase/storage.rules niega todo mientras no se implemente branding con membresías. No afirmar que logos/uploads están habilitados. El comando emulators actual arranca Auth, Firestore y Functions; Storage requiere añadirlo explícitamente.
- Android/Capacitor, paquetes Java de plugins y prueba instrumental migrados coordinadamente a net.pachax.app. Nombre visible PACHAX.
- src/core/platform.ts, templates.ts, sales.ts y finance.ts definen contratos canónicos tenantId, tres businessTypes, módulos/capacidades/presets, autorización de UI Platform separada y sesiones de soporte conceptuales. **No constituyen autorización de servidor ni reemplazan todavía el esquema legacy.** El registry devuelve copias independientes; billingEnforcement=false, aiAssistant=false. El menú legado filtra Bot con el flag; sus archivos siguen disponibles.
- Dominio monetario en centavos y peso en gramos, BigInt para productos/intermedios y redondeo half-up por línea. Pruebas 250g/325g a Bs60 y carrito mixto Bs54; caja excluye QR. Aún no hay POS heladería conectado ni escrituras de estas ventas.
- Login rediseñado, claro crema/petróleo, composición desktop y login directo móvil; animación CSS de nodos con prefers-reduced-motion. Reemplazadas referencias PACHAX Flow en src, incluidos tickets de diagnóstico y componentes heredados.
- docs/SETUP-PACHAX.md y docs/research/amapola.md. La página oficial Facebook fue bloqueada por el proveedor (`Online fetch throttled`); no se usaron homónimos, no hay catálogo/precios/branding confirmados públicamente.

### Verificaciones de esta entrega parcial

- Typecheck aprobado; build de emulador aprobado, con advertencia heredada de bundles grandes.
- 16 pruebas nuevas de entorno/dominio/política UI: `npm run test:platform`. Son pruebas unitarias, **no pruebas de seguridad Platform en Firestore**.
- 55 pruebas de distribución y etiquetas de reportes aprobadas.
- 56 comprobaciones de reglas/operaciones existentes aprobadas mediante `npm run test:rules` con triggers del emulador. No certifican todavía aislamiento multiempresa del nuevo esquema.
- `npx cap sync android`, `:app:assembleDebug` y `:app:assembleDebugAndroidTest` aprobados. No ejecutados en hardware. Artefacto debug generado con configuración demo; no distribuir como producción.
- Login inspeccionado visualmente desktop/móvil; dimensiones sin overflow horizontal comprobadas en 360×640, 375×812, 390×844, 412×915, 768×1024, 1366×768 y 1920×1080. No se ha realizado QA responsive de las tres plantillas.
- ESLint focalizado en archivos nuevos/core/login/config/tests aprobado. ESLint global falla: 211 errores y 30 advertencias en código heredado y artefactos generados. No ocultar ni afirmar lint global aprobado. En la base actual eslint.config.js solo ignora dist; falta excluir correctamente productos de build Android y resolver deuda TS.
- Functions agotó el descubrimiento inicial (10s); iniciar con FUNCTIONS_DISCOVERY_TIMEOUT=60 resolvió. El CLI local usó Node24 aunque Functions declara Node22; falta repetir con el runtime objetivo. En PowerShell usar firebase.cmd y el argumento `--only "firestore,auth,functions"` entre comillas.

### Trabajo pendiente autorizado (no presentar como terminado)

1. Migrar Auth/membership, contexto, repositorios, triggers, mantenimiento, cachés, reglas e índices de restaurants/pachax a tenants/{tenantId}; comprobar aislamiento real y no hacer reemplazo textual global.
2. Implementar autorización Platform en servidor/colección protegida o claims, bootstrap seguro y tests negativos; los helpers src/core son solo contratos de UI.
3. Onboarding transaccional seguro, alta de owner/empresa, branding Storage y usuarios internos en servidor; selector de empresa.
4. /platform completo: directorio paginado, ficha, quick settings, auditoría, Support View con rol visual/identidad persistente, solo lectura efectiva, elevación con confirmación/motivo/expiración; Template Preview con datos ficticios. Nada de esto está conectado hoy.
5. Generalizar distribución conservando P0; integrar/rediseñar restaurante; conectar POS peso/unidad, inventario comercial y caja de heladería. Reutilizar un motor de impresión y uno offline. El registry no prueba que los módulos estén implementados; offlineOperations se deja vacío hasta validar adaptadores nuevos.
6. Completar QA de reglas y operaciones multiempresa/Platform, responsive de todas las plantillas, índices/paginación, contraste de branding y Android físico. Billing/finanzas solo preparados, sin datos reales ni pasarela.

Este párrafo describía el estado anterior fijo en `pachax`; el estado vigente está en el checkpoint superior. No vender ni describir esta entrega como SaaS multiempresa terminado.

## Solicitud y límites

El propietario quiere convertir el flujo de producción, almacenes, distribución, ventas y cobros en la primera categoría de PACHAX, y añadir posteriormente tiendas, restaurantes y otros negocios. El nombre de la aplicación es PACHAX. La marca visual actual es provisional; el rediseño se hará después de conectar el nuevo entorno.

Esta copia parte del estado de trabajo de la app del cliente al 11/09/2026, versión Android 1.2.5. Se copió el código actual, incluidos cambios sin commit, sin copiar el historial Git. El original está en G:/pachax-comandero y este proyecto en C:/PACHAX. Son proyectos independientes. La limpieza futura del código exclusivo del cliente pertenece al chat original y NO se hizo como parte de esta clonación.

## Categoría inicial: Producción y distribución

Pensada para fabricantes y distribuidores con productos, lotes, fechas de vencimiento, almacenes, rutas y cartera de clientes. El sistema maneja costos de producción, pero todavía no constituye un sistema industrial completo de recetas, órdenes de fabricación y consumo de materias primas.

## Funciones heredadas a conservar

- Administración: panel, ventas directas, clientes, productos con foto y costos, inventario, lotes, alertas, despachos, transferencias, gastos, créditos y cobros, confirmación QR, cambios/devoluciones, cierres, reportes y usuarios.
- Almacén: inventario y movimientos, despacho y retorno de productos, transferencias y conciliación física. Sin ventas financieras, clientes ni impresoras en su menú.
- Distribuidor: venta de su ruta, gastos, cobros y cierre propio. La cartera de créditos es compartida entre Administración y distribuidores; las ventas y cierres de otros distribuidores no deben quedar expuestos.
- Soporte: configuración técnica y proceso de limpieza con doble confirmación y respaldo restringido; sin acceso comercial ordinario.
- CI como identificador de cliente, fotos opcionales, crédito vencido que bloquea ventas, stock por lote y vencimiento, confirmación QR separada del efectivo.
- Historial general de inventario con PDF, Excel/PDF generales en español, estado de cuenta, tickets térmicos Bluetooth ESC/POS y configuraciones de impresión.
- Persistencia sin conexión y cola de operaciones con confirmación del servidor. Inicio de sesión requiere internet si se cerró la sesión.
- Merma por redondeo: NO inventar reglas. Quedó pendiente de definición comercial.

## Adaptación histórica realizada el 11/09/2026 (Android vigente: net.pachax.app)

- Identidad visible PACHAX; recursos nuevos y provisionales. Retirado logo térmico específico del cliente; el ticket conserva el nombre textual.
- Android com.pachax.app, versión 0.1.0, código 1. No reutilizar el identificador de la app original.
- Empresa técnica inicial `pachax`; frontend, funciones y reglas apuntan al mismo valor.
- Funciones renombradas a processPachaxOperation, refreshPachaxCredit, initializePachaxCredit y changePachaxMemberPassword, junto con sus llamadas cliente.
- Sin configuración Firebase de producción ni remoto Git. Emuladores ficticios demo-pachax-platform, con puertos propios.
- Excluidos datos descargados, informes, copias de seguridad, credenciales, binarios APK, cachés e historial Git originales. Ejemplos locales anonimizados; catálogo opcional de ejemplo genérico.

## Arquitectura y restricciones importantes

React + TypeScript + Vite; Capacitor Android; Firestore/Auth; Functions Node 22; impresión Bluetooth y TCP; ExcelJS y jsPDF.

La colección `restaurants` y el tipo `mobile_distribution` siguen siendo nombres internos del esquema. Se conservan para no romper referencias, permisos y operaciones. El nombre comercial de la categoría es Producción y distribución.

La app inicia directamente el módulo distribution. Permanecen módulos y servicios anteriores de restaurantes como material reutilizable y dependencias; NO están conectados como categorías terminadas. No borrarlos sin analizar imports y pruebas. El sistema actual opera una sola empresa técnica `pachax`: no usarlo aún para clientes independientes en el mismo Firebase. Multiempresa exige parametrizar frontend, triggers, mantenimiento, permisos y pruebas de aislamiento, no solamente añadir correos diferentes.

Las fotos del flujo distribution se comprimen y guardan en los documentos; hay un helper heredado para Storage. No dar por habilitado Storage hasta definir su uso y reglas. La configuración web conserva el campo del bucket por compatibilidad de inicialización.

## Orden acordado para continuar

1. Usuario entrega configuración web del NUEVO Firebase y URL del NUEVO repositorio GitHub.
2. Configurar servicios, primera cuenta administrativa, reglas/índices/funciones, pruebas y firma propia. Leer docs/CONFIGURACION.md.
3. Rediseñar la primera categoría para PACHAX, aprovechando el orden funcional existente.
4. Definir y desarrollar aislamiento multiempresa y catálogo de módulos; después otras categorías.

## Preferencias del propietario

Quiere trabajo autónomo, sin alterar funciones sin avisar; buen diseño en celular y tablet; menús legibles y formularios sencillos; pruebas reales en entorno aislado; resumen de cambios y pendientes; documentación que permita continuar desde otro chat. No prometer ausencia absoluta de errores: indicar qué se comprobó y qué falta probar con servicios/hardware reales.

## Cómo retomar en un chat nuevo

Abrir C:/PACHAX como proyecto y pedir: «Lee AGENTS.md y CONTEXTO.md, revisa el estado de las pruebas y continúa con la configuración independiente de PACHAX». No es necesario acceder al historial completo del chat original.

## Verificación de la copia (11/09/2026)

- Instalación reproducible con npm ci en frontend y functions, sin vulnerabilidades reportadas por npm en esa ejecución.
- Compilación TypeScript/Vite y sincronización Capacitor correctas.
- Android assembleDebug correcto con com.pachax.app. Firma debug únicamente.
- Compilación del APK de prueba instrumental de la app (`:app:assembleDebugAndroidTest`) correcta; no ejecutado en un dispositivo físico. El comando global assembleDebugAndroidTest también intenta compilar pruebas propias de dependencias y encontró versiones Kotlin duplicadas en capacitor-cordova-android-plugins. Usar el objetivo :app para las pruebas de esta aplicación; revisar esa dependencia antes de ampliar pruebas de plugins.
- 55 pruebas del motor de distribución y prueba de traducciones de reportes aprobadas.
- 50 comprobaciones de reglas y operaciones del servidor aprobadas en demo-pachax-platform, incluidas transacciones, concurrencia, créditos cruzados y permisos de soporte.
- Acceso desde Chrome a las cinco cuentas ficticias aprobado, sin error de permisos en sus pantallas iniciales. Esta prueba no reemplaza un simulacro exhaustivo de cada botón en el nuevo Firebase.
- Huellas de los 192 archivos fuente copiados contrastadas con el original: ninguno fue modificado en el proyecto original.
- Búsqueda en código activo sin nombre, identificador Firebase, identificador Android ni datos personales detectados del cliente original. Las referencias de procedencia solo quedan en documentación y en el manifiesto de huellas.
- Node local utilizado en estas pruebas: 24; Functions declara Node 22 para despliegue. Verificar nuevamente con ese runtime y el proyecto real al conectar servicios.
- No hubo despliegue, push a GitHub, migración de datos ni creación de usuarios reales.

Pendientes reales: configuración y permisos del nuevo Firebase, repositorio remoto, administrador real, firma de publicación, validación Bluetooth con dispositivo físico, rediseño de PACHAX y arquitectura multiempresa. No presentar esta preparación como una plataforma multiempresa ya lista para vender.

## Gestión administrativa de usuarios (11/09/2026)

- Administración puede editar el nombre y el correo de acceso de cada usuario. El cambio se coordina en Firebase Authentication, el perfil de miembro y el mapa interno del usuario; el correo nuevo se usa en el siguiente inicio de sesión.
- Administración puede desactivar, reactivar, cambiar la contraseña o eliminar el acceso. La eliminación conserva ventas, despachos y movimientos históricos porque esos registros guardan sus propios datos de auditoría.
- No se permite eliminar la propia cuenta ni desactivar, eliminar o cambiar de rol a la última cuenta administrativa activa.
- Las modificaciones y bajas pasan por `changePachaxMemberPassword`; las reglas bloquean cambios directos para que no se pueda evitar la protección del servidor.
- Validación local aprobada: TypeScript, ESLint, build web, 55 pruebas del motor, etiquetas de reportes en español, 56 comprobaciones de reglas/operaciones y prueba visual de gestión de usuarios a 360 x 800.
- `scripts/validate-user-management.cjs` es destructivo y se debe ejecutar únicamente contra `demo-pachax-platform` después de `npm run seed:demo`, con los emuladores y Vite activos. Puede necesitar `PLAYWRIGHT_MODULE` si Playwright no está instalado en el proyecto.

## Avance: flujo restaurante en PACHAX Studio (22/09/2026)

Rama `codex/restaurante-turnos-mesas`. Trabajo acotado a la plantilla Restaurante de Studio (`src/demo/restaurant`), sin conectar Firebase ni alterar la aplicaci�n de distribuci�n.

- Turno local persistido en `localStorage`: apertura con usuario/fondo, ventas por m�todo, resumen, efectivo esperado, bloqueo del POS y cierre impedido mientras haya mesas/cuentas abiertas. Historial de turnos y campos de conciliaci�n preparados.
- Mesas clicables con detalle, apertura y consumo, solicitud/reapertura de cuenta, selector r�pido de productos, creaci�n de producto asociado al cat�logo local y pago con c�lculo del vuelto; mesa se libera despu�s del cobro.
- Pedidos, l�neas/timestamps, lotes de comanda, identificadores de turno/mesa, pago y eventos de auditor�a guardados en datos demo locales. Impresi�n del navegador se usa para la vista imprimible; batch y sus l�neas quedan trazables y bloqueadas. Adaptaci�n opcional compatible en `src/types.ts`.
- POS/caja del template utiliza estado compartido y no acepta nuevas �rdenes ni cobros sin turno.
- Verificaci�n: `npm run typecheck`, lint focalizado y `npm run build:emulator` aprobados. `npm run lint` global mantiene 232 errores/6 advertencias heredados; el build normal requiere Firebase deliberadamente sin configurar. Dev server local en puerto 5190 (`npm run dev:emulator -- --host 0.0.0.0`).
- Pendiente: revisi�n manual completa en viewport m�vil; completar soporte de m�todo tarjeta/otro en el esquema com�n de `PaymentMethod`; entrega conectada requiere repositorios tenant/backend y cola/idempotencia del servidor. Los datos de Studio son demo, locales al navegador y no constituyen caja transaccional multiusuario.
## Avance: comprobante físico de arqueo (23/09/2026)

- Caja / Turnos permite imprimir un resumen desde la vista activa y desde el modal de arqueo. El comprobante incluye fondo inicial, ventas en efectivo/QR/tarjeta, entradas y salidas de efectivo, esperado, contado, diferencia y movimientos manuales.
- `cashPrint.ts` genera HTML para impresión térmica de 80 mm o papel normal. Por ahora abre el diálogo estándar del navegador y queda aislado para un proveedor de impresión o Bluetooth.

## Auditoría canónica Restaurante (24/09/2026, feat/restaurant-next)

- Fuente visual única: RestaurantExperience. RestaurantApp la usa para producción; StudioShell crea el iframe /demo/restaurant?embed=studio, DemoRuntime monta RestaurantDemo y este monta RestaurantExperience. No existe RestaurantStudioView ni una copia visual. El proveedor de producción conserva sus adaptadores actuales; la persistencia transaccional multiusuario queda pendiente de backend.
- La base BurgerLab sigue en CajaView (POS, carrito, pedidos, historial, origen WhatsApp, entrega/recojo, cobro) y CocinaView (KDS). PACHAX les pasa órdenes, productos y callbacks del proveedor demo. Se eliminó localOrders del POS. Order.tableId es la identidad estable; tableInfo es snapshot legible y fallback legacy centralizado en restaurantOperations.ts.
- RestaurantDemo gobierna órdenes, mesas, catálogo, turno, stock y auditoría. POS ocupa la mesa real; nuevas líneas se agregan a la misma orden; una cuenta solicitada exige reapertura; pagar o cancelar libera mesa. Pedidos, KDS, Historial, Caja y Reportes comparten órdenes. Clientes deriva visitas y consumo desde órdenes. Caja lee el personal guardado en Usuarios.
- Productos activos, visibles y disponibles se comparten entre Productos, POS y selector múltiple de Mesas. POS inicia en TODOS. Insumos y recetas enlazan por ID. Inventario se descuenta al imprimir comanda una sola vez; los lotes guardan itemIds y una nueva impresión contiene solo líneas nuevas. Documento de comanda separado para 80 mm.
- Caja deriva ventas de órdenes pagadas del turno y movimientos manuales; efectivo, QR, tarjeta y mixto llegan al mismo resumen. El cambio no aumenta ventas. El cierre exige arqueo y ninguna cuenta abierta.
- Demo migra operaciones v1 a v2, reconcilia tableInfo legacy con tableId y conserva la marca de fixtures antiguos para limpiarlos al abrir turno. Una demo nueva inicia con mesas libres y sin órdenes, conservando catálogo e inventario. Restablecer demo explícitamente limpia todas las keys pachax:restaurant-demo:* y tickets locales; no toca datos de producción.
- Branding usa --primary, --accent, --background y foreground legible generado por utilidad central. POS usa acento configurable en Agregar y primario en selección. CajaView mantiene bot management para BurgerLab legacy; PACHAX lo desactiva por capability y no hace polling de bot. WhatsApp como origen sigue activo. Retraso general y pausa pertenecen al control de bot legado; tiempos KDS permanecen en órdenes/items.
- Prueba manual local: turno Bs 200, producto nuevo Bs 25, POS a Mesa 2, adición de dos bebidas Bs 30, KDS Cocina/Barra preparar/listo/entregar, comanda bloqueada, solicitud de cuenta, efectivo Bs 60 con cambio Bs 5, mesa libre, Caja Bs 55 y efectivo esperado Bs 255, Historial y Reportes Bs 55. Otra comanda de Lomo redujo insumo 18 500 a 18 220 g y papas 45 000 a 44 800 g. Studio mostró la misma orden y reaccionó al nombre y colores claros.
- Suites: typecheck, test:restaurant (10), test:cash (1), test:platform (21), test:distribution (55), build:emulator y git diff --check aprobaron. Build normal exige variables Firebase de producción ausentes. Pendiente: backend tenant/multiusuario, hardware de impresión, confirmación física de impresión. QA visual de Studio embed completado en 390×844 y 768×1024 mediante Chrome aislado; la herramienta de interacción dejó de responder y el flujo interactivo final se realizó antes de esa falla.
- Lint focal de dominio/proveedor Restaurante aprueba; lint global actualmente reporta 236 errores y 6 avisos heredados, incluidos 11 de CajaView legacy. No se hizo un refactor global fuera de Restaurante.

## Configuración de salón y mesas (24/09/2026, feat/restaurant-next)

- `RestaurantExperience` mantiene la interfaz visual única. La configuración de sectores y mesas vive en el proveedor de demo (`RestaurantDemo`) y se entrega a `RestaurantTables` como datos y acciones; producción conserva su proveedor separado, pendiente de repositorio tenant.
- `restaurantFloor.ts` define acciones de crear, editar, archivar y reordenar sectores y mesas; los IDs son estables. Una mesa con cuenta activa no puede desactivarse ni archivarse. Archivar un sector con mesas exige trasladarlas a otro sector. El archivo es lógico para conservar referencias históricas.
- El modo «Administrar salón» se muestra a owner/admin/team. La operación normal usa los mismos componentes de Mesas y POS: sectores por `sectorId`, mesa por `tableId`; el nombre es solo presentación. Las mesas inactivas o archivadas no se ofrecen para nuevas ventas. Dashboard calcula métricas desde mesas activas visibles.
- La demo persiste sectores junto a mesas en `pachax:restaurant-demo:operations:v2` con `schemaVersion: 3`. Una migración asigna `sectorId` a mesas legacy; los datasets full/empty tienen un grafo coherente, y empty permite crear el primer sector y mesa. Restablecer demo limpia ambas entidades con el resto del fixture.
- Validación manual local: crear sector Patio y Mesa Patio A, seleccionar la mesa en POS, registrar pedido de Bs 58, comprobar cuenta en Mesas y persistencia tras recarga; dashboard mostró 2/13. Pruebas de dominio cubren CRUD, archivo seguro, migración y POS por ID.

## Inventario operativo Restaurante (24/09/2026, feat/restaurant-next)

- Productos → Ingredientes muestra el stock actual con su unidad base (por ejemplo, Lomo Fino Vacuno en gramos) desde el mismo estado de inventario que POS y Mesas actualizan al confirmar consumos. La demo también escucha cambios de `inventory-store:v1` de otra pestaña del mismo origen para refrescar el saldo visible sin recargar; la sincronización entre dispositivos sigue pendiente del repositorio transaccional de producción.
- `RestaurantExperience` sigue siendo la UI canónica. `RestaurantDemo` conserva el estado local compartido de productos, órdenes, mesas, movimientos y turnos. El proveedor de producción todavía no tiene repositorio transaccional de inventario; antes de usar varios dispositivos reales hay que implementar validación y escritura atómica en backend con clave idempotente por línea de pedido.
- `inventoryEngine.ts` concentra cálculo por producto directo o receta, conversiones g/kg y ml/L, validación de stock, consumo al confirmar pedido POS o nueva tanda de Mesa, devolución parcial/total, movimientos con stock anterior/final, IDs de orden/línea/mesa/turno y usuario. Reimprimir una comanda no repite el descuento. Cancelar la última unidad cierra la cuenta anulada y libera la mesa; el historial permanece.
- `RestaurantInventory` muestra stock actual, mínimo, estado y movimientos filtrables. Productos permite configurar stock directo, etiqueta de unidad y recetas por ID. Los movimientos de compra, merma, pérdida, cortesía, consumo interno y ajuste se distinguen de ventas; Caja recibe únicamente pagos y movimientos de dinero. Reportes muestra consumo confirmado aunque la cuenta esté abierta.
- La apertura de turno guarda snapshot de stock; el cierre requiere conteo físico y guarda teórico, físico y diferencia sin modificar stock por esa diferencia. El arqueo aparece en Caja, impresión y Turnos cerrados de Historial. Los datos demo actuales migran a `schemaVersion: 4` y guardan productos+movimientos juntos en `inventory-store:v1`; discrepancias detectadas entre ambos al cargar se anotan como movimientos explícitos de reconciliación local para revisión.
- Prueba manual en origen local aislado: turno Bs 200, Corona con 24 unidades, POS Mesa 1 vende 2 → 22; Mesa 2 vende 3 → 19 con cuentas abiertas; cancelación parcial desde Mesas; pago Mesa 2 Bs 30 con recibido Bs 50; cierre con efectivo esperado/contado Bs 230, conteo físico 21 frente a teórico 22, diferencia -1 guardada en Historial. Luego se probó la cancelación de la última unidad, que liberó la mesa; un ajuste a stock 2 bloqueó un nuevo pedido de 3 sin crear cuenta. Una confirmación nativa de navegador durante la prueba produjo una brecha local entre stock y libro; se sustituyó por modal, se centralizó la actualización del par stock/movimientos y la migración ahora registra la reconciliación. No se ha validado concurrencia entre usuarios reales.
- Validación: `npm run typecheck`, `npm run test:restaurant` (21), `npm run test:cash`, `npm run test:platform`, `npm run test:distribution` y `git diff --check` aprobados. `npm run build` normal sigue bloqueado por las variables Firebase de producción ausentes; usar `npm run build:emulator` para esta rama local. Lint global conserva errores heredados fuera de este cambio.

## Corrección de recetas con gramos y mililitros (25/09/2026, feat/restaurant-next)

- El catálogo full modela Lomo con gramos de carne/papas, Limonada con 350 ml de base y Copa de vino con 200 ml. La venta descuenta esos insumos desde el mismo motor de inventario y deja sus movimientos trazables por orden y línea.
- La carga local migra de forma no destructiva inventarios persistidos: restaura recetas de fixture que antes quedaron vacías, transforma la reserva histórica de vino de botellas a mililitros, convierte movimientos y conteos de turno asociados, y agrega la base de limonada sin borrar productos ni movimientos creados por el usuario. `schemaVersion` pasa a 5.
- Pruebas de dominio verifican el catálogo real: una venta de lomo, dos limonadas y una copa deja carne en 18 220 g, papas en 44 800 g, base de limonada en 11 300 ml y vino en 17 800 ml.
- El cobro ahora es una salvaguarda final de inventario: si una cuenta de Mesa se pagó sin haber pasado antes por POS o por impresión de comanda, confirma sus líneas pendientes al cobrar. La clave idempotente por orden/línea evita descontar por segunda vez productos ya confirmados. Todos los platos y bebidas del fixture full tienen receta; productos nuevos pueden usar receta o stock directo. `schemaVersion` pasa a 6.

## Operación integrada de Club nocturno (25/09/2026, feat/nightclub-operations)

- `NightclubExperience` sigue siendo la única interfaz visual para producción, demo pública y Studio. `NightclubDemo` y `NightclubApp` usan el mismo controlador local y dominio; Studio llega mediante `DemoRuntime`.
- Una cuenta se vincula a una mesa por ID estable y conserva todas sus rondas. POS permite añadir varios productos en una ronda; Barra avanza su preparación. Al enviar la ronda se consume cada insumo de su receta una sola vez y se registra un movimiento con cuenta, ronda, operador y saldos anterior/final. El cobro no vuelve a descontar inventario.
- Caja deriva efectivo, QR, tarjeta, pagos mixtos, entradas, salidas y efectivo esperado del turno. El cierre exige cuentas cobradas, guarda efectivo contado y diferencia; el movimiento del día puede imprimirse. Clientes permite alta/edición, vinculación a cuentas, consumo derivado y enlace WhatsApp sin enviar mensajes automáticamente.
- El dataset full une productos, recetas, inventario, cuentas, rondas, mesas, clientes y turno por IDs. El dataset empty permite comenzar sin productos. La demo persiste operaciones en `pachax:nightclub-demo:operations:v2`, sincroniza pestañas del mismo origen y Restablecer demo borra esa key junto con el resto de datos demo. No representa sincronización entre dispositivos: para operación multiusuario real falta un backend transaccional con idempotencia y permisos.
- Se conservó la estética oscura del club. La gestión de usuarios en esta fase es un directorio local; todavía no asigna permisos ni autentica personas. Impresión física depende del navegador y la impresora configurada.

## Salón editable de Club nocturno (25/09/2026, feat/nightclub-floor-management)

- Salón ofrece «Administrar salón»: crear y renombrar zonas; crear y editar mesas con nombre, zona, capacidad y estado libre/reservada. Las mesas con cuenta activa conservan su estado y relación por ID. Los nombres duplicados dentro de una zona se rechazan.
- Zonas y mesas usan el mismo dataset del controlador Nightclub; aparecen inmediatamente en Salón, dashboard y selector POS. La demo persiste cambios en la key v2 existente, incluso tras recargar, y guarda eventos de auditoría. Al liberar una reserva desde la edición se marca la reserva confirmada como cancelada.
- Verificación manual local: se creó zona Pista y Mesa Pista 1, se comprobó que el POS la ofrece como libre y que dashboard muestra Pista 0/1 después de recargar. Luego se renombró a Mesa Pista A y se cambió la capacidad a 6; Salón reflejó ambos cambios. El backend transaccional multiusuario sigue pendiente.

## Efectivo visible en Caja de Club nocturno (25/09/2026, feat/nightclub-live-cash-balance)

- Caja muestra arriba, en una tarjeta destacada, el efectivo que debe haber en ese momento: fondo inicial + ventas cobradas en efectivo + entradas de efectivo − salidas de efectivo. QR y tarjeta quedan fuera del dinero físico. Se reutiliza `nightclubCashSummary`, el mismo cálculo usado para arqueo y recibo impreso.
- Verificación manual local: con fondo Bs 1.000 y una venta QR Bs 756, el efectivo esperado seguía en Bs 1.000; una entrada de efectivo Bs 20 lo actualizó de inmediato a Bs 1.020. El movimiento de prueba queda en los datos locales de la demo hasta restablecerla.

## Auditoría operativa y preparación backend de Nightclub (25/09/2026, feat/helmy-nightclub-lounge)

- `docs/NIGHTCLUB-AUDIT.md` documenta CURRENT vs DESIRED: producción todavía usa fixture en memoria y demo persiste localmente; Nightclub no tiene aún adaptador Firestore ni Functions operativas. `NightclubRepository` define el límite para un futuro proveedor tenant, con colecciones separadas bajo `tenants/{tenantId}` y comandos sensibles idempotentes.
- La experiencia canónica conserva un solo `NightclubExperience` para producción, Studio y demo. POS muestra catálogo y cuenta en paralelo en escritorio; móvil/tablet usa catálogo amplio, carrito sticky y drawer. Zonas, Cuentas y Barra tienen responsabilidades separadas. La navegación visible y las acciones se reducen por rol simulado; producción deberá obtener permisos desde Membership y revalidarlos en backend.
- `NightclubAccount` admite destino mesa o cliente sin mesa, múltiples pagos y saldo pendiente. Las rondas de entrega directa nacen listas; Barra usa Pendiente, En preparación, Listo y Entregado al mesero. Solicitar cuenta bloquea nuevas rondas y una reapertura explícita las habilita.
- Inventario usa movimientos con anterior, variación, nuevo saldo, actor, fecha y motivo. Las rondas aceptan operationId para evitar doble descuento; una anulación revierte una vez y queda auditada. Productos distinguen unidad, composición y sin control de stock; soportan referencia de imagen con fallback local.
- Rules permiten lecturas Nightclub según permisos/capabilities y bloquean todas las escrituras directas. El emulador aprobó 27 comprobaciones multiempresa, incluidas lectura propia, rechazo cruzado, miembro desactivado y escritura directa denegada. No se desplegaron Rules ni Functions; Functions sigue pendiente de Blaze y de implementar los comandos transaccionales del repositorio.
- QA visual local aprobado en 360x800, 390x844, 768x1024, 1366x768 y 1440x900. Se corrigió el drawer móvil cubierto por la navegación y se movió el menú lateral al breakpoint de escritorio. Demo full/empty, simulación de Mesero y Studio canónico cargaron sin errores de consola.
- Validación: typecheck; Nightclub 11/11; Platform 24/24; Restaurante 25/25; Distribución 55/55; aislamiento tenant 27/27; build:emulator y git diff --check. El emulador declaró Node 22 pero usó Node 24 del host y avisó que firebase-functions está desactualizado; validar runtime Node 22 antes de un deploy.

## Núcleo de confiabilidad Nightclub (25/09/2026, feat/nightclub-reliability-core)

- Producción Nightclub falla cerrada sin fixtures. El contrato productivo usa subscriptions específicas y comandos; no existe listener ni documento gigante de dataset.
- Se añadieron despachador application-first, outbox, estados de sincronización, transporte de gateway, adaptador IndexedDB web y contrato de estado UI. La aceptación local ocurre después de persistir; Android requiere seleccionar y validar SQLite antes de conectar producción.
- `nightclubCommand` prepara transacciones idempotentes para turnos, cuentas, rondas, estados, cancelación/reversión, cobro, movimiento de caja e inventario. Deriva tenant/actor/permisos/precios/estado desde servidor y rechaza colisiones de `operationId`. Cortesías/void quedan bloqueados hasta definir autorización.
- ADR y plan de pruebas documentan device-only vs Edge, conflictos, coste cualitativo y pendientes. No hubo deploy ni activación de Blaze.

## Historial de Barra Nightclub (propuesta original de feat/nightclub-bar-history, 27/09/2026)

- Barra e Historial general comparten `NightclubBarHistory` sobre las mismas cuentas, rondas, pagos, inventario y eventos de `NightclubDataset`. La fecha comercial se toma de la apertura del turno: ventas posteriores a medianoche siguen en la misma jornada. La demo incluye una jornada cerrada anterior enlazada por IDs.
- La propuesta original incluía rondas sin pago, descuentos sobre saldo, devoluciones por línea y una tercera opción «Venta directa en barra». La integración vigente de arriba adapta el historial al cobro por ronda y a «Pedido en barra»; esas operaciones originales no están habilitadas.
- Producción sigue bloqueada hasta conectar un repositorio seguro y la proyección histórica. El gateway de cortesías aún necesita unificarse con los documentos normalizados. No considerar localStorage como persistencia multiusuario.

## Corrección de pedidos directos en Barra (29/09/2026, cambios-dario)

- El destino de POS ahora es explícito: Mesa o Barra. Al alternar, se limpian cuenta, mesa y nombre temporal anteriores; una venta directa no puede heredar una mesa seleccionada.
- Las nuevas cuentas de Barra usan `serviceTarget.type: 'bar'` y `orderType: 'BAR'`; no tienen `tableId`. Se conserva la lectura de cuentas legacy `customer` y se normalizan las nuevas escrituras.
- El dominio y las Functions rechazan una cuenta directa que declare mesa, y rechazan el cobro si el tipo de cuenta y su destino no coinciden. Historial y Cuentas muestran `Venta directa en Barra` y nunca contabilizan esas ventas como mesa.
- El nombre en Barra es opcional y solo vive en la cuenta de venta: no crea un cliente permanente. La cuenta conserva su propio pago, jornada, inventario y movimientos de Caja.
- Validación: `typecheck`, Nightclub (31), plataforma (27), build de emulador y lint focal aprobaron. La suite de Functions con emuladores necesita una ejecución disponible: en esta estación quedó esperando el arranque del emulador después de generar Functions y Rules.

## Estados de pago funcionales en POS Restaurante (30/09/2026, cambios-dario)

- En el POS canónico, Studio con Dataset Completo y demo comparten los tres estados reales: pagado, pendiente y cortesía. Mesas ya no fuerzan PENDIENTE ni bloquean PAGADO/REGALO.
- Un pago inmediato se inserta una sola vez como cuenta pendiente y se liquida de forma atómica con efectivo, QR, tarjeta o un pago mixto cuyos importes deben sumar el total exacto. El efectivo valida recibido y calcula cambio; Caja toma los pagos normalizados.
- Pendiente conserva la cuenta abierta y no registra ingreso en Caja. Una cortesía queda cerrada, no crea pagos ni ingresos, conserva valor comercial, autorizador y timestamp, libera la mesa y descuenta existencias como movimiento `courtesy` separado de una venta.
- Historial muestra responsable y valor comercial de la cortesía. En Studio, el rol Equipo conserva capacidades de caja y autorización de cortesías del dataset completo; los demás roles siguen limitados por sus capacidades.
- Validación: `typecheck` y `test:restaurant` (27) aprobaron; build de emulador en ejecución antes de integrar.

## Cambio de producto pagado Nightclub (07/10/2026, cambios-dario, trabajo local sin commit)

- Se agreg� en Cuentas el cambio autorizado de una l�nea pagada antes de la entrega: conserva la l�nea original como devuelta, crea una ronda de reemplazo, registra auditor�a product_exchange, actualiza existencias y solo cobra o devuelve la diferencia.
- Un cambio m�s caro mantiene el pago original y exige el pago complementario. Uno m�s barato permite devoluci�n de efectivo �nicamente hasta el efectivo realmente recibido; para QR/tarjeta se guarda una devoluci�n electr�nica pendiente sin alterar la caja f�sica. Las rondas entregadas se bloquean. Preparaci�n admite recuperable, merma o consumo interno.
- Falta a�n conectar este contrato a una operaci�n transaccional de Firebase para uso multiusuario real; el comportamiento validado es el dominio y persistencia local de la demo.
- Validaci�n local: typecheck y Nightclub 45/45 aprobados; build:emulator aprobado. El lint global mantiene 262 errores heredados fuera de este cambio.


## Comisiones de Servicio Nightclub (08/10/2026, cambios-dario, trabajo local sin commit)

- Productos de tipo botella pueden marcarse como comisionables por porcentaje o monto fijo. Cada ronda guarda un snapshot de la regla para mantener el historial aunque el producto cambie luego.
- POS permite elegir de forma opcional el responsable activo de Servicio. Una comision pasa de pendiente a ganada solo al existir pago completo y entrega; reembolsos, anulaciones y cambios invalidan la linea afectada.
- Usuarios y roles muestra el resumen de comisiones y Administracion puede liquidarlas en efectivo, QR, tarjeta u otro. El pago de comision queda como salida de caja; solo efectivo modifica el efectivo esperado. Utilidad registra la comision al ganarse y no la duplica al liquidarla.
- Validacion local: typecheck, lint, test:nightclub 58/58 y build:emulator aprobaron. Produccion sigue pendiente de comandos Firebase transaccionales y permisos validados en servidor.


## Impresion de comandas Hamburgueseria (08/10/2026, cambios-dario, sin commit)

- Hamburgueseria sigue usando RestaurantExperience con perfil counter_service. Al confirmar una venta crea una comanda de texto y un trabajo persistente separado; no crea una segunda venta ni vuelve a descontar inventario.
- El ticket incluye numero de pedido, hora, tipo de entrega, cliente opcional, productos, cantidades y observaciones. Excluye precios, totales y pagos. Las adiciones y reimpresiones conservan una secuencia propia.
- Impresoras permite configurar nombre, area, conexion, ancho de papel y modo. El navegador abre su dialogo manual; USB, red y Bluetooth requieren el agente local/nativo, que aun no existe para la demo web.

## Imagenes de productos en POS Nightclub (13/10/2026, cambios-dario, sin commit)

- `NightclubPOS` conserva las imagenes configuradas y ahora usa un fallback semantico si falta `imageUrl` o la imagen no carga: cerveza, botella de licor, lata/refresco, jarra, coctel y comida.
- No se modificaron precios, recetas, inventario, FIFO, ventas ni caja. La vista es canonica, por lo que Studio, demo y la experiencia productiva comparten el resultado.
- Validacion tecnica: `npm run typecheck`, ESLint focalizado, `npm run build:emulator` y `git diff --check` aprobaron. La validacion visual interactiva queda pendiente porque esta ejecucion no tuvo control de un navegador autenticado.

## Validación visual Nightclub productivo (14/10/2026, `cambios-dario`, sin commit)

- Se validó únicamente con Firebase Emulator: administrador de prueba en Caja 2, cuenta de Barra con 3 cervezas y pago QR de Bs 300.
- Desde la interfaz productiva se devolvió físicamente 1 cerveza por Bs 100. Firestore conservó 2 unidades vendidas, `refundedAmount: 100`, el pago `partially_refunded` y restauró una unidad al lote `beer-lot` de `cashbox-2`.
- Un usuario Mesero sin permiso recibió rechazo de lectura en la interfaz y no obtuvo el botón de reembolso. El modo productivo mantiene visibles solo módulos de consulta; POS, Caja, Inventario y demás escrituras siguen bloqueados.
- Studio continuó en el dataset Completo y su POS mostró los fallbacks específicos de producto, incluido Energizante como lata/vaso de bebida, sin imágenes rotas.
- El historial canónico ahora interpreta líneas y pagos `partially_returned` / `partially_refunded` provenientes de Firestore, mostrando cantidad e importe reembolsados sin convertir la ronda en una devolución total.

## Integración de liquidación de rondas Nightclub (21/10/2026, `integrate/nightclub-cashbox-pending-review`)

- Se revisó el cambio exclusivo de `cambios-dario` para `settlePendingRound` y se portó el flujo necesario a una rama basada en `nightclub-member-cashbox-assignments`. La acción productiva en Cuentas utiliza el gateway y conserva la caja, ubicación y turno vigentes; no se expone a Demo/Studio.
- La liquidación valida el saldo de la cuenta, evita volver a cobrar pagos generales previos y requiere rondas con inventario aún no consumido. El pago y el consumo FIFO son una operación idempotente; reintentos no duplican pago ni stock. Rondas ya en Barra conservan su estado.
- Se agregaron pruebas de emulador para pagos, atribución a caja, idempotencia, concurrencia, permisos, reintentos, stock insuficiente y compatibilidad con pagos previos. Se añadió prueba de cableado de acciones del controlador.
- Validación: `test:nightclub-pending-settlement`, `test:nightclub-orders-backend`, `test:nightclub-cashbox-read-isolation`, `test:nightclub-first-run`, `test:nightclub`, `test:tenant-core`, `test:platform-security`, `test:platform`, `test:restaurant`, `test:restaurant-backend`, `test:distribution`, `test:cash`, `test:reports`, `typecheck`, `build` y `git diff --check` aprobaron. ESLint de archivos nuevos aprobó; el lint conjunto aún reporta deuda heredada de Nightclub y no se refactorizó.
- Main permanece en `a66e5adc24d1033f91dc0d13d5da87afc94a3f86`. No se desplegó Firebase ni producción. La Preview de la rama se verificará después de publicar.

## Nightclub first-run y cajas configurables (19/10/2026, `nightclub-first-run-bootstrap`)

- Onboarding y `createTenant` crean en su transacción el Almacén general, la ubicación de Caja principal y Caja principal para `nightclub_lounge`; no abren turnos ni crean stock ficticio. Los reintentos verifican la infraestructura existente sin duplicarla.
- `initializeNightclubInfrastructure` permite que owner o administración autorizada inicialicen tenants anteriores si los documentos están ausentes. Los estados parciales o incompatibles se rechazan sin sobrescribir. `createNightclubCashbox` crea una caja adicional y su ubicación vinculada en la misma operación idempotente del gateway.
- Configuración Nightclub muestra ubicaciones y cajas, ofrece inicialización solo a roles autorizados y permite añadir cajas. Caja y POS no operan sin contexto de caja confirmado cuando hay cajas configuradas. Las Rules mantienen bloqueadas las escrituras cliente de infraestructura, contextos y turnos.
- Verificación local en emuladores: `test:nightclub-first-run` 15/15; `test:nightclub-orders-backend` 14 escenarios; `test:onboarding` 16; `test:tenant-core` 71; `test:platform-security`; `test:platform` 191; `test:nightclub` 92; `test:restaurant` y backend 57/57; `test:distribution` 55; `test:cash` 4; `test:reports`; typecheck y build aprobados.
- ESLint focalizado reporta 166 problemas heredados en Nightclub; no hay errores en líneas añadidas y los archivos nuevos y `NightclubSettings` pasan. `test:nightclub-first-run-ui` verifica en Chromium el mensaje de primer uso, la inicialización, el formulario de Caja 2 y el `operationId`; el gateway y persistencia se verifican por separado en emuladores.
- No se desplegó Firebase ni se modificó `main`. La rama se publicó y Vercel creó un Preview Ready del commit de bootstrap.
## Hotfix de orden de hooks en Caja Nightclub (20/10/2026)

- En `NightclubCash`, el aviso de infraestructura pendiente ahora se evalúa después de todos los hooks (`useState`/`useMemo`), conservando la UI y las protecciones para no operar sin una caja confirmada. La prueba Chromium actualiza props del componente montado durante las transiciones sin cajas → configurada → confirmada → sin cajas y también verifica compatibilidad legacy; no reporta errores de React.
- Validación: first-run backend 15/15, first-run UI Chromium PASS, Nightclub 59/59, backend Nightclub 14/14, Platform 191/191, Platform security 40/40, Restaurant 59/59 incluyendo 57/57 del backend, Distribution 55/55, typecheck, build y ESLint focal PASS. La suite `multiTenantIsolation` ahora prepara la caja y el lote FIFO de Caja 1 para reflejar el onboarding y la autoridad de inventario actuales; sus 72 comprobaciones pasan. El primer intento de first-run emulator tuvo timeout de carga en Functions Emulator con Node 24 del host frente al runtime declarado Node 22; el reintento pasó completamente.
- Sin cambios a bootstrap, operaciones, permisos, Rules, inventario, pagos, otras plantillas, Studio o Demo. El commit `6f41f9ba` se publicó en `nightclub-first-run-bootstrap`; Vercel Preview de `pachax-app` quedó Ready en `https://pachax-ksjyntor1-pachaxbo-8256s-projects.vercel.app` y sirvió HTTP 200. No mergear main ni desplegar Firebase.

## Nightclub: aislamiento de lectura financiera por caja (20/10/2026, rama `nightclub-member-cashbox-assignments`)

- Firestore Rules ahora combinan el permiso canónico, miembro activo, sucursal autorizada y `cashboxIds` en cuentas, rondas, pagos, turnos, movimientos de caja y comisiones/pagos de comisión. Owner/Admin conservan el acceso de sucursal; una membresía legacy sin campo conserva compatibilidad; una lista vacía niega todas las cajas. Documentos históricos con caja desconocida quedan denegados para miembros restringidos. Las escrituras directas siguen cerradas.
- El repositorio filtra lecturas restringidas en Firestore con `branchId` + `cashboxId in [...]`, divide grupos para respetar el límite de disyunciones y mantiene queries sin restricción para legacy/administración. Cambios de membresía cancelan listeners, vacían el estado de cajas revocadas y vuelven a consultar; durante la carga de membresía el acceso financiero permanece cerrado. Nuevos pagos, movimientos de caja y comisiones guardan `cashboxId`/ubicación para satisfacer el alcance.
- Índices agregados en `firebase/firestore.indexes.json` para las consultas de cuentas/estado, rondas/estado, pagos, turnos, movimientos por turno y comisiones/pagos de comisión. No se desplegaron Rules ni índices.
- Prueba de Rules y listeners con Firebase Emulator `demo-pachax-platform`: 7/7 checks; la prueba de backend Nightclub también verifica lectura Caja 1/Caja 2 y pago cross-cashbox denegado sin escrituras. La prueba frontend ejercita los listeners reales del repositorio/helper, su filtro Firestore y revocación en tiempo real; no monta el hook React en un renderer.
- Validación: build de Functions/Rules, typecheck, build, tenant-core (72), Platform security (40), first-run (15), Nightclub backend (15 escenarios), Nightclub (92), Platform (192), Restaurant (59), Restaurant backend (57), Distribution (55), Cash (4), Reports y aislamiento por caja (7/7) aprobados. `git diff --check` aprobado. ESLint mantiene exactamente la deuda preexistente en archivos Nightclub tocados (36 errores en total, delta 0); archivo helper nuevo sin errores.
- Pendiente de publicar en la rama y verificar el Preview de Vercel. No se modificó `main`, no se desplegó Firebase y no se usó producción para pruebas.

## Distribución 5A — paridad San José (21/10/2026, `codex/distribution-san-jose-parity`)

- Base Platform verificada: `origin/main` `c7d0b41b22a1870a96e993859b891b6eb91550e4`. Base San José verificada: `origin/main` `6c8be730b86c1d5001a86cd5326152f017f953fb`; el checkout de origen quedó intacto.
- Corregido el acoplamiento venta administrativa/despacho: el backend elimina `dispatchId` para venta de Administración y el cierre/conciliación de ruta descarta ventas centrales y ventas históricas de otra ruta. Añadidas pruebas de emulador y dominio.
- Fechas de venta/verificación QR ahora se muestran explícitamente en zona Bolivia; fechas históricas sin offset se presentan como fecha simple. La verificación y Rules existentes ya evitan duplicados y cotejan el monto actual; Platform no tiene rectificación de venta comparable para implementar versionado QR.
- Matriz completa y contrato de compatibilidad de catálogo para 5B: `docs/DISTRIBUTION-5A-SAN-JOSE-PARITY.md`. El bloque 5A.2 resuelve caja administrativa separada, estado de cuenta completo y resumen por producto/ubicación; el trabajo de diagnóstico sigue acotado a mostrar rechazos de la cola con ID/tipo/fecha y copia de detalles allowlisted.
- Smoke de operaciones en Firebase Emulators sobre `demo-pachax-platform`: 105 comprobaciones aprobadas antes de 5A.2. El nuevo smoke verifica además atribución administrativa canónica, gastos/cobros por origen, cierres concurrentes/idempotentes y separación de rutas. No se conectó a Firebase productivo.

## Distribución 5A.2 — caja administrativa y estado de cuenta (21/10/2026, `codex/distribution-san-jose-parity`)

- Ventas, cobranzas y gastos nuevos de Administración reciben en Functions origen administrativo y `routeId: central`, ignorando una ruta antigua enviada por el navegador. Los registros de ruta conservan su origen y nunca entran al cierre administrativo.
- `closure` en modo `administrative` guarda un cierre diario en `distClosures/admin_close_YYYY-MM-DD`, con ventas efectivo/QR/crédito, cobranzas efectivo/QR, gastos, efectivo esperado/declarado y diferencia. La transacción permite un solo cierre por día; pruebas cubren doble operación, concurrencia y usuario distribuidor denegado. Turnos y stock no se alteran.
- Créditos y Clientes muestran/exportan un estado cronológico para Administración. El repositorio lee por páginas las ventas, cuentas, cobranzas y ajustes/devoluciones autorizados; el saldo progresivo se compara con la cartera actual para señalar inconsistencias. PDF y Excel usan los exportadores existentes. No se cambian Rules ni índices.
- Lotes muestra cantidades por producto/ubicación, lotes, costo/valor solo cuando hay costos completos y cantidad de ingreso solo si existe su movimiento. Los resúmenes no mutan lotes ni balances. La cola rechazada ahora muestra ID, operación, fecha, motivo y copia un detalle técnico sin payload ni secretos.
- Movimientos del día antiguos sin marca fiable de origen se excluyen automáticamente del cierre; la interfaz advierte revisar el efectivo contado. No se reclasifica historia ni se incluye dinero de ruta por inferencia.
- Validación final: `typecheck`, `build`, `git diff --check`, `test:distribution` (59), `test:reports`, `test:platform` (194), `test:nightclub` (94), `test:restaurant` (59), `test:cash` (4), `test:tenant-core` (72 en emuladores), `test:platform-security` (40 en emuladores), `test:restaurant-backend` (57 en emuladores), `test:nightclub-orders-backend` (15 flujos/casos backend) y `serverOperations.test.mjs` (114 comprobaciones) pasaron. `build:functions-core` y `build:rules` pasaron. ESLint focal reporta un solo error heredado de `react-hooks/preserve-manual-memoization` en `ClosureView.tsx:281` (`productRows`), cero warnings y ningún error nuevo.
- Rama publicada: `codex/distribution-san-jose-parity`. El Preview de `pachax-app` para `f25aae0ed1fa42a9719dcfa15ea7c3495cda2c48` quedó `Ready` en `https://pachax-9cw3w0zas-pachaxbo-8256s-projects.vercel.app`. `origin/main` sigue en la base aprobada; no se desplegaron Firebase Rules/Functions ni se tocó producción o el repo San José.

## Distribución 5A.3 — integridad financiera final (21/10/2026, `codex/distribution-san-jose-parity`)

- Base inicial verificada: `origin/main` `c7d0b41b22a1870a96e993859b891b6eb91550e4`; HEAD inicial `0ec2c4ea5f4723d4191fafd244c484b6bd5968ca`. El cierre administrativo y las operaciones financieras de Administración comparten un marcador de jornada transaccional: operaciones concurrentes se ordenan con el cierre; lo que llega después se deniega, incluidos reclamos y anulación de gasto. Una operación de Distribuidor no lee ni escribe ese marcador.
- La conciliación ahora incluye entradas/salidas de reclamos en efectivo y QR además de ventas, cobros y gastos. No hay reapertura automática ni se reescribe historia. Cierre de Administración limitado a la sucursal `main`; movimientos históricos de origen desconocido siguen fuera y requieren revisión manual.
- Estado de cuenta consulta Firestore Server, ordena de forma estable y lee páginas completas; desconexión/permiso denegado falla visiblemente. El ledger expone movimientos y asignaciones legacy no asociables, compara saldo reconstruido con cartera y bloquea exportaciones incompletas. La demo lee su adaptador propio. Límite: un cobro legacy sin referencia alguna al cliente no puede atribuirse en una consulta por cliente; se reporta como limitación de auditoría, no se inventa vínculo.
- Lotes continúan siendo resumen de solo lectura; no se altera cantidad, FIFO/FEFO o costo.
- Pruebas: `serverOperations.test.mjs` result guardado indica 119 comprobaciones aprobadas; `test:distribution` 59; `test:reports` PASS; `test:platform` 195; `test:platform-security` 40; `test:tenant-core` 72; `test:restaurant-backend` 57; `test:nightclub` 94; `test:restaurant` 59; `test:cash` 4; typecheck y build PASS. ESLint focal: 10 errores heredados (9 en `demoDistributionRepository.ts`, 1 `react-hooks/preserve-manual-memoization` en `ClosureView.tsx:290`); no hay errores nuevos en los otros archivos modificados. `git diff --check` PASS.
- Rama sigue sobre `origin/main` esperado; no se ha publicado el trabajo 5A.3, desplegado Firebase ni cambiado producción. Vercel Preview pendiente de push.

## Distribución 5B — onboarding por rubro y recorridos integrales (21/10/2026, `codex/distribution-universal-5b`)

- El alta pública (`completeOnboarding`) y el asistente de empresa adicional (`createTenant`) reciben un `industryProfile` tipado, validan los nueve rubros y, para `route_distribution`, crean `distSettings/catalog` y sus categorías iniciales en la transacción de creación. No se generan productos ni existencias de muestra; los reintentos preservan el catálogo y detectan discrepancias del rubro. Las otras plantillas mantienen su flujo.
- La unidad operativa de nuevos productos quedó limitada en Rules a `kg`, `unit` y `package`; las unidades legacy siguen siendo legibles. La suite integral valida 0.25 kg, rechaza 1.5 paquetes, conserva cajas/bolsas/botellas como SKU separados, mantiene el contenido de presentación descriptivo y conserva `unitLabel` en snapshots de venta.
- Nuevo `distributionUniversalE2E.test.mjs` recorre cinco tenants emulados independientes (bebidas, alimentos, limpieza, ferretería y mascotas) mediante onboarding, Functions y operaciones reales: catálogo/SKU, ingreso por lotes, despacho FEFO, venta central y de ruta, crédito/cobranza, retorno, recepción/conciliación y cierres de ruta/administración. Verifica saldos, movimientos y ventas con cálculos separados. Se registró además un enlace de handlers de operaciones ya implementados para que cierres, ajustes, gastos y reclamos formen parte del flujo procesado.
- Validación local: build de Functions y Rules, `typecheck`, `build`, onboarding 20, E2E 21, Rules Distribution 29, Distribution 59, reportes, Platform security 40, tenant core 72, backend Restaurante 57, Distribution first-release recovery 4, Platform, Restaurant 59 y Nightclub 94 pasaron. Build conserva la advertencia existente de chunks mayores a 500 kB. ESLint focal de las dos pantallas reporta 3 errores preexistentes en `PublicRegisterView.tsx` (setState en efecto y manejo de error); ningún error en `OnboardingWizard.tsx`.
- Trabajo en rama `codex/distribution-universal-5b`, sobre `origin/main` `c7d0b41b22a1870a96e993859b891b6eb91550e4`; no se desplegó Firebase ni se modificó el repositorio San José. El Preview requiere publicar el commit final y comprobar su build.

## Distribution 5C — hotfix frontend (21/10/2026)

- Rama `codex/distribution-5c-hotfix`, basada en el `main` productivo `8efafc8695e33ba2526f19dfbe7cfae1e24af6a2`. No se modificaron Functions, Rules, IAM ni datos de producción.
- `saveProduct` normaliza opcionales vacíos y elimina los campos previos en Firestore; el guardado online espera confirmación y muestra errores sin cerrar el formulario. Offline conserva la cola/cache existente y muestra que queda pendiente de sincronización. Se cubren campos ausentes, limpieza de peso/SKU/contenido/foto/presentación y valores numéricos cero.
- Los controles de Inventario usan permisos canónicos: owner/admin pueden seleccionar ubicación y ajustar donde corresponde; intake permanece limitado al almacén central conforme al backend. Warehouse conserva su acceso asignado; Distributor no recibe controles administrativos.
- Pruebas focales `test:distribution` y `test:reports` pasan; ESLint focal y `git diff --check` pasan; typecheck pasa. Build pasa; Vite conserva advertencia de chunks mayores a 500 kB.
- Commit de implementación `1824269`; rama publicada en `origin/codex/distribution-5c-hotfix`. Vercel `pachax-app` Preview Ready para ese SHA. En navegador se verificó la demo de Distribución: formulario crea/edita/limpia opcionales; owner ve selector, ingreso, ajustes, historial y lotes; Warehouse conserva operaciones asignadas sin selector; Distributor no ve controles administrativos. Se restauró el dataset demo tras la prueba.\n- Pendiente: autorización específica para integrar/publicar el hotfix en Production y, por separado, recrear tenant/usuarios QA temporales en Firebase producción. No se modificó Firebase ni se crearon datos productivos.

## Gestión de rutas comerciales en Distribución (22/10/2026, `fix/distribution-route-management`)

- Usuarios incluye controles Owner/Admin para crear rutas, renombrar y activar/desactivar sin borrar identificadores ni historial. La asignación a distribuidores existentes ahora persiste `routeIds` por gateway; altas y reasignaciones solo aceptan rutas existentes y activas. Guardar ruta espera confirmación Firestore y reporta error comprensible. Productos dejó de sembrar rutas ficticias.
- Dispatches oculta el uso nuevo de rutas inactivas en UI y el procesador de operaciones lo rechaza server-side; los despachos ya abiertos conservan su flujo. No cambian cálculos de venta, inventario, retorno ni cierre. No se modificaron Rules.
- Prueba focal de Firebase Emulators: owner crea/edita ruta; distribuidor no puede administrar rutas; owner asigna/reasigna por gateway; almacén ingresa y despacha; distribuidor vende, declara retorno y cierra; caja e inventario concilian; otro tenant no puede leer la ruta; rutas inactivas no permiten asignación o despacho nuevo. 7 grupos de comprobaciones aprobados.
- `typecheck`, `build`, `test:distribution` (59), `test:platform-security` (40), ESLint focal y `git diff --check` aprobados. No se ejecutó el E2E de cinco rubros. La primera ejecución de Platform Security tuvo timeout transitorio al cargar el emulador; el reintento aprobó.
- El cambio de asignación y la protección server-side de rutas inactivas modifican `tenantGateway`/`processTenantOperation`; para que surtan efecto en producción requerirán despliegue aprobado de Functions. Rules, Firebase productivo y producción no se modificaron. Preview queda pendiente de publicar y validar.

## Hotfix de permisos y preservación de rutas (22/10/2026, `fix/distribution-route-management`)

- `distRoutes` usa un gate acotado a roles activos `owner`, `admin` y `superadmin` de la membresía del tenant; `accountant` conserva sus otros permisos de distribución mediante `tDistAdmin`, que no se modificó. Las escrituras requieren que `tenantId` coincida y el borrado físico de rutas está prohibido para todos.
- La suite focal de emuladores verifica creación/edición por Owner/Admin/superadmin activo, rechazo a accountant para crear/renombrar/activar/desactivar/borrar, conservación de la ruta y del cierre histórico al denegar borrado, ruta inactiva y rechazo de nuevas asignaciones/despachos, más aislamiento entre tenants.
- `test:distribution-route-management` (8 grupos), `test:distribution` (59), `test:platform-security` (40), `typecheck`, `build`, ESLint focal del test y `git diff --check` pasan. El build conserva la advertencia previa de chunks mayores a 500 kB.
- `origin/main` continúa en `b10b35dbada961de47fee6306544174528298eaa`. No se desplegaron Rules/Functions ni se crearon recursos productivos. Este commit se publicará únicamente en `fix/distribution-route-management`; Release y QA productivo requieren autorizaciones nuevas y separadas.

## Tutoriales interactivos de Nightclub — primera entrega (23/10/2026, `feature/tutoriales-discoteca`)

- Se añadió una guía interactiva dentro de la experiencia canónica de Nightclub, con pasos ligados a controles reales, resaltado, navegación entre módulos, pausa, volver, salir, Escape y progreso reanudable por usuario/tenant en almacenamiento local del navegador.
- El recorrido de pedido explica POS → cobro confirmado → Barra (En preparación → Listo) → entrega desde Cuentas por Servicio/mesero. Solo Demo/Studio permiten al usuario decidir si confirma una práctica en su dataset aislado. En tenant la guía permite navegación y borradores, pero bloquea abrir cuentas, pagos y cambios operativos. Barra no recibe acción de entrega.
- Validación: `typecheck`, `build:emulator`, `test:nightclub` (94) y pruebas tutoriales focales (4) pasan. Chrome headless comprobó apertura, spotlight, navegación POS, Escape y reanudación. El servidor existente responde en `http://127.0.0.1:5190/`. ESLint focal de los archivos nuevos pasa; ESLint general continúa fallando por errores preexistentes repartidos por el repositorio (530 errores reportados).
- La rama se creó desde `origin/main` `958cbac52f6394467e75106fb6605eb4c84b674e`; no se hicieron commit, push, merge ni despliegue. No se modificaron otras plantillas.

## Tutoriales Nightclub — corrección de posición y recorridos por rol (23/10/2026)

- La tarjeta se ubica según el espacio real alrededor del control, con separación y límites de viewport; recalcula en cambios de ventana, contenido y scroll. El resaltado permite el clic al objetivo. Los pasos que abren/cambian de formulario avanzan después de que termina el manejador real, evitando perder el clic cuando React desmonta el control.
- La guía recomendada depende del rol y solo incluye secciones permitidas: Administración/preparación (14 pasos, panel principal → Inventario → Productos → Zonas → Usuarios → Caja → Reportes), Mesero/Servicio (POS, pedido, pago opcional de práctica, Barra y entrega autorizada), Cajero (7 pasos de turno/cobro/movimientos/arqueo solo informativos), Barra (3 pasos: cola → preparar → Listo, sin Entregado), Socio (lectura). Administrador puede elegir recorridos adicionales mientras su matriz permita esas secciones.
- Insumos y productos abren sus formularios reales, explican campos/vínculos y cancelan sin guardar por defecto. Confirmar operaciones solo existe mediante clic expreso en Demo/Studio aislado; en tenant las operaciones sensibles quedan en modo explicativo. El avance queda bajo clave de usuario + entorno/tenant + sucursal + tutorial.
- Verificación de esta continuación: typecheck y 94 pruebas `test:nightclub`; 10 pruebas focales de recorridos/posición; Chrome headless recorrió Inventario y Productos, verificó objetivo clickeable, no superposición en escritorio/móvil, Escape y reanudación. Build `build:emulator` pasa con aviso existente de chunks grandes. ESLint de `tutorials/**` pasa; lint focal más amplio incluye errores preexistentes en vistas legacy. Localhost continúa en `http://127.0.0.1:5190/demo/nightclub`.
- Rama `feature/tutoriales-discoteca`, base `origin/main` `958cbac52f6394467e75106fb6605eb4c84b674e` integrada al HEAD (0 commits ahead/behind al iniciar). Sin commit, push, merge ni despliegue.

## Tutorial Administrador — Inventario y recetas (23/10/2026, `feature/tutoriales-discoteca`)

- El recorrido del administrador ahora tiene 51 pasos e incluye captura guiada de Ron de práctica (botellas y ml) y Coca-Cola de práctica (cantidad, presentación y unidad ml), además de costos opcionales. En Demo solo se guarda al pulsar Guardar; IDs estables vuelven a abrir los formularios existentes y evitan duplicar insumos y producto al reiniciar. El tenant muestra estos pasos como explicación.
- Después guía la creación voluntaria de “Vaso de ron con Coca-Cola — Práctica”, su categoría, precio ficticio positivo, receta enlazada a insumos existentes (50 ml de Ron y 150 ml de Coca-Cola), guardado y verificación en POS. El envío de ronda de práctica queda como acción explícita de Demo, sin cobro. Si ya existe una ronda con ese producto, los pasos cambian a solo lectura para no repetirla.
- La receta ya descuenta existencias al enviar la ronda. Chrome headless recorrió la práctica en un perfil aislado: tras enviar, Ron pasó de 2 botellas a 1 cerrada + 700 ml abierta y Coca-Cola de 3000 a 2850 ml; la ronda no tuvo pagos. La guía aclara que la anulación no restaura automáticamente el ml de botellas abiertas.
- Enter en campos de una línea valida y avanza sin enviar el formulario; selectores válidos avanzan automáticamente, los costos se pueden omitir y las notas de varias líneas conservan Enter. El guardado sigue limitado al botón real. El progreso continúa hasta Zonas, Usuarios, Caja, Reportes y Supervisión; las otras guías por rol se conservan. Studio solo muestra guías autorizadas al usuario actual; la selección de otros roles permanece en Demo.
- Verificación: typecheck; build `build:emulator`; Nightclub 95; pruebas del motor/tutorial 13; Chrome headless cubrió insumos, receta, POS, envío de ronda, saldos, ausencia de cobro y persistencia idempotente. ESLint focal de tutoriales, vistas de inventario/productos, dominio, pruebas, Demo y controller pasa. El `npm run build` estándar requiere variables de Firebase que no están disponibles; no se leyeron ni inventaron credenciales.
- Localhost responde HTTP 200 en `http://127.0.0.1:5190/demo/nightclub`. Rama `feature/tutoriales-discoteca`, `origin/main` y HEAD permanecen en `958cbac52f6394467e75106fb6605eb4c84b674e` al inicio de esta iteración; sin commit, push, merge ni despliegue. Se preserva el trabajo local anterior de tutoriales.

## Tutorial Nightclub — avance y separación del formulario (23/10/2026)

- Causa del avance prematuro: el listener global de clic marcaba como completado cualquier paso interactivo, incluso los campos que debían esperar Enter. Además, la reevaluación de transiciones dependía de cambios de viewport y podía no volver a ejecutarse al actualizarse el DOM de React.
- Los inputs de texto y número ya no avanzan por clic, foco, input o blur; Enter valida el control y no envía el formulario, luego avanza y enfoca el siguiente campo. Textareas conservan Enter y ofrecen Continuar. Select solo avanza al cambiar a un valor válido; un valor existente se confirma con Enter o Continuar. Casillas requieren cambio real. Acciones con resultado de dominio (guardar/preparar) esperan el estado correspondiente y las transiciones de formularios esperan el siguiente control.
- La tarjeta evita el diálogo completo en escritorio. En móvil, cuando no cabe a un lado, queda compacta en una franja superior reservada y el diálogo conserva scroll en el espacio restante. Se recalcula con cambios del DOM, scroll, tamaño y contenido. El diálogo recupera sus estilos originales al salir del paso/guía.
- Se conserva la guía de Administrador con 51 pasos y la práctica Ron + Coca-Cola + receta; no hay guardado automático. Chrome headless usó un perfil temporal aislado, completó el registro voluntario y receta 50/150 ml, verificó POS, envío Demo sin pago, ubicación fuera del formulario en escritorio y móvil, y pausa/reanudación conservando un borrador.
- Verificación: `typecheck`, `build:emulator`, `test:nightclub` (95), pruebas tutoriales focales (14), ESLint focal, `git diff --check` y E2E de Chrome pasan. Build conserva el aviso existente de chunks grandes. Localhost responde HTTP 200 en `http://127.0.0.1:5190/demo/nightclub`.
- Rama `feature/tutoriales-discoteca`; tras `git fetch --all --prune`, `origin/main` y HEAD siguen en `958cbac52f6394467e75106fb6605eb4c84b674e` (0 ahead/behind). Se conservaron los cambios locales previos; no se hizo commit, push, merge ni despliegue.

## Nightclub — contraste global de modo oscuro (23/10/2026, `feature/tutoriales-discoteca`)

- Causa: el shell de Nightclub usaba las superficies y `color-scheme` oscuro pero heredaba el `color: #172033 !important` global; etiquetas y títulos sin color explícito quedaban oscuros sobre fondos oscuros. Los placeholders eran demasiado tenues y los tokens secundarios preparados no se usaban en el alcance afectado.
- El shell ahora aplica sus tokens de primer plano, los textos secundarios y placeholders tienen tonos claros legibles, las opciones de select siguen el tema activo y los textos/accesorios de marca calculan un primer plano con mejor contraste. El override existente del modo claro conserva su precedencia y su paleta.
- Chrome headless recorrió Inventario, Productos, POS, Barra, Caja, Zonas, Usuarios, Reportes, Cuentas, Clientes, Relacionadores, Socios e Historial; comprobó color de títulos, modal y campos de Inventario, tutorial abierto, transición oscuro → claro → oscuro y capturó pantallas en un perfil temporal. Las capturas son artefactos temporales, no archivos del repositorio.
- `typecheck`, `build:emulator`, `test:nightclub` (95), la prueba Chrome del tutorial, la nueva prueba de tema, ESLint focal (con reglas legacy que ya fallaban en `NightclubExperience.tsx` excluidas) y `git diff --check` pasan. ESLint focal sin exclusiones conserva 17 errores preexistentes en esa vista; no se ampliaron ni repararon por estar fuera del alcance. Build conserva el aviso existente de chunks grandes.
- Localhost responde HTTP 200 en `http://127.0.0.1:5190/demo/nightclub`. Rama `feature/tutoriales-discoteca`; `origin/main`/HEAD siguen en `958cbac52f6394467e75106fb6605eb4c84b674e`; se preservó todo el trabajo local anterior y no se hizo commit, push, merge ni despliegue.

## Nightclub — separar la práctica de Inventario, Productos y Receta (23/10/2026)

- La guía de Administrador mantiene 51 pasos, pero ahora explica con palabras sencillas primero los ingredientes comprados y su registro en Inventario; después espera el clic real en Productos y enseña la receta. Los pasos de navegación esperan el clic del usuario y no cambian la pantalla por sí solos.
- Ron de práctica: 10 botellas, 750 ml y costo Bs 80 por botella; ambas presentaciones de venta quedan desactivadas. Coca-Cola: 2 L, medida convertida a ml, costo de práctica Bs 20 por litro (el dato se normaliza a Bs 0,02/ml). El usuario puede cambiar cantidades y costos. El sistema conserva placeholders desactivados para las presentaciones de Ron, que no aparecen activos para venta/POS; Coca-Cola no crea presentación de venta.
- El producto final se crea voluntariamente en Productos; su receta vincula 50 ml de Ron y 150 ml de Coca-Cola. El pedido de prueba en Demo descuenta esos insumos al enviarse, sin registrar pago. IDs estables conservan actualización en lugar de duplicación. Zonas, Usuarios, Caja y Reportes siguen después del ejercicio.
- Verificación: TypeScript mediante `build:emulator`; `test:nightclub` 95/95; tutorial focal 14/14; Chrome headless recorrió formularios, ingrediente sin producto activo, receta, POS, envío y saldos, además de exigir navegación manual hasta Zonas, Usuarios, Caja y Reportes; ESLint focal y `git diff --check` pasan. El build mantiene el aviso existente de chunks grandes. Sin Firebase ni datos productivos.
- Localhost `http://127.0.0.1:5190/demo/nightclub`. Rama `feature/tutoriales-discoteca`; `origin/main`/HEAD `958cbac52f6394467e75106fb6605eb4c84b674e` (0/0); se conservaron los cambios locales previos. Sin commit, push, merge ni despliegue.

## Estabilización de interacciones del tutorial Nightclub (23/10/2026)

- Diagnóstico del paso 2/51: el recorrido y el listener de captura permiten clics en los objetivos; overlay y spotlight declaran `pointer-events: none`, la tarjeta se posiciona fuera del objetivo y los listeners se limpian en el cleanup de React. La prueba anterior usaba `HTMLElement.click()` para navegar, así que no verificaba hit testing real ni detectaba una tarjeta/capa que interceptara el ratón.
- La prueba Chrome ahora comprueba que el centro de Inventario recibe el hit test, que la tarjeta no lo cubre y las capas dejan pasar eventos, y navega con eventos físicos de ratón CDP. Verifica el encabezado de Inventario y avance único al paso 3/51. El mismo recorrido conserva las pruebas de formulario, Enter, selectores, casillas, guardado, receta, pausa y reanudación.
- No se encontró una regresión del motor en la interacción real; no se cambió su comportamiento. `typecheck`, `build:emulator`, `test:nightclub` (95), tutorial focal (14), E2E de Chrome, ESLint focal y `git diff --check` pasan. Build mantiene el aviso existente de chunks grandes.
- Localhost responde HTTP 200 en `http://127.0.0.1:5190/demo/nightclub`. Rama `feature/tutoriales-discoteca`; tras fetch, HEAD y `origin/main` son `958cbac52f6394467e75106fb6605eb4c84b674e` (0/0). Se conservaron cambios previos. Sin commit, push, merge ni despliegue.

## Tutorial Nightclub — guardado de Ron y Coca-Cola en Refrescos (23/10/2026)

- Causa del paso detenido en «Guardar»: el formulario se desmontaba al guardar, mientras el tutorial seguía esperando el botón y la confirmación solo reconocía el flujo de Ron. Ahora el avance de Ron/Coca-Cola depende de la señal emitida tras finalizar correctamente el guardado; cerrar el formulario no produce esa señal. Se conservan IDs estables de práctica y el panel identifica la fila por ID, no por nombres coincidentes.
- El Ron nuevo empieza con Botella y Vaso desactivados; el tutorial activa Botella y configura Bs 350, manteniendo Vaso desactivado. La presentación y la receta apuntan al mismo registro físico: la botella completa descuenta 750 ml del mismo stock del que la receta usa mililitros. La prueba de dominio cubre una venta de botella seguida por una receta sin duplicar inventario ni costo.
- Coca-Cola se registra o edita desde Refrescos. Los registros anteriores en ml se actualizan por su ID y conservan stock/costo; la nueva práctica usa una botella de 2 L con costo Bs 40, sin exigir presentación de venta. La receta enlaza el mismo insumo por ID y consume 150 ml junto a 50 ml de Ron. Después de guardar, Demo muestra «Todos» para encontrar la fila real incluso si un filtro la ocultaba.
- Chrome headless con clics físicos cubrió registro de ambos insumos, guardado y avance, receta, disponibilidad en POS, envío de práctica sin pago, descuento de 50/150 ml, y repetición de la guía editando Ron/Coca-Cola sin reponer sus existencias abiertas ni cerradas.
- Verificación: `typecheck`, `build:emulator`, `test:nightclub` (96), tests del tutorial (15), E2E de Chrome y ESLint focal de los archivos independientes pasan; `git diff --check` pasa. El build conserva su aviso de chunks mayores a 500 kB. El lint que incluye `NightclubExperience.tsx` conserva 17 errores legacy de esa vista, fuera de las líneas modificadas por esta corrección.
- Localhost responde en `http://127.0.0.1:5190/demo/nightclub`. Rama `feature/tutoriales-discoteca`; `origin/main` y HEAD `958cbac52f6394467e75106fb6605eb4c84b674e` (0/0). Se conservaron cambios locales previos. Sin commit, push, merge ni despliegue.
## Admin C1.3 — catálogo público y solicitudes comerciales (25/10/2026)

- Candidata local aislada en `codex/commercial-c1-3`, desde C1.2 `23ce6b161285091367470b6f4ed8f7fb6d1b2604`; `origin/main` comprobado en `c927b45e7f7ad6347086b589970a10e21376d6a7`. La línea incorpora el fix ESLint de Gemini `6cc4124` en contenido idéntico mediante `c1db75f` y conserva G3.2-B en `45befb0`. Worktrees de C1.2, Gemini y main no se modificaron. Sin push, Preview, merge o deploy.
- Admin → landing usa `publicCommercialGateway.getCatalog`, que entrega una proyección server-side limitada a datos publicados/aprobados. Rules deniega lectura pública directa del catálogo y escrituras a solicitudes/rate limits. Al despublicar, el plan desaparece; drafts y errores no presentan precios estáticos como oficiales; las demos gratuitas siguen separadas de contratación.
- Visitantes anónimos pueden enviar una solicitud validada por servidor. Hay límites de campos/tamaño, consentimiento, HMAC de origen e idempotencia, rate limit de ocho solicitudes diarias por IP seudonimizada y App Check obligatorio fuera de emulador. La callable no crea tenant, pago, suscripción ni entitlements. Owner/Admin gestionan estado y propuesta borrador con implementación única, mensualidad/anualidad separadas, permiso `plans.manage`, idempotencia y auditoría; Support permanece excluido.
- Chrome headless + emuladores verificó publicación, visualización del nombre/precio en landing, refresh, despublicación, formulario anónimo, persistencia, gestión Owner, rechazo de Support/usuario normal y CTAs de demo Hamburger/Retail. `firebase/tests/platformSecurity.test.mjs` pasa 68 comprobaciones en `firebase emulators:exec` con configuración y puertos aislados; `build:functions-core`, `build:rules`, typecheck, `build:emulator`, ESLint focal y `git diff --check` pasan. El build normal requiere seis variables Firebase ausentes en el entorno, no se inventaron; el build equivalente de emulator sí finalizó.
- Runner reproducible: `scripts/test-commercial-admin-c1-3-browser.mjs`; informe técnico: `docs/CODEX-C1-3-PUBLIC-COMMERCIAL-FLOW.md`. QA Auth/Firestore fue solamente en `demo-pachax-platform`, con puertos 9397/8387/5307 y Vite 5297; fixtures fueron eliminados y los emuladores se apagaron.
- Pendiente antes de Production: App Check web con reCAPTCHA v3 y `VITE_FIREBASE_APPCHECK_SITE_KEY`, Secret Manager `PUBLIC_COMMERCIAL_RATE_LIMIT_SECRET` (32+ caracteres aleatorios), decisión de TTL/retención, deploy coordinado de Firestore Rules, `platformGateway` y `publicCommercialGateway` del codebase `pachax`. No se alteraron Production, `main`, IAM, precios productivos, contratación ni Billing.
- Decisión: GO técnico local; NO-GO para habilitar solicitudes en Production hasta provisionar y desplegar los requisitos anteriores. C1.3 detenido tras entregar candidata para revisión; no comenzar C2 automáticamente.

## C1 cierre comercial y accesos de demos (27/10/2026)

- Rama aislada `codex/commercial-c1-close-pr`, basada en `origin/main` `775867bb633f98420dd70fb74ce4d57f77eb9e8d`; incluye selectivamente los commits comerciales. No se mezclaron cambios de Gemini ni Darío, y no se tocó `main`. Se corrigió el CTA antiguo de Hamburger (`/demo/restaurant?mode=counter`) a la ruta canónica, se agregó el selector Gastronomía → salón (próximamente) / servicio rápido (demo gratis) y se mantuvo Retail; disponibilidad de demo queda separada de provisioning/contratación.
- Vercel `pachax-app` en el equipo autorizado contiene `VITE_FIREBASE_APPCHECK_SITE_KEY` en Production. Build con entorno Production de Vercel pasó y checks de proyecto/App ID/site key no imprimieron valores. `ReCaptchaEnterpriseProvider` está en cliente y App Check se exige únicamente en `publicCommercialGateway`. El secreto existente se enlaza a esa Function en código; la callable aún no figura desplegada en Firebase Production, así que su identidad runtime/acceso IAM efectivo siguen sin poder comprobarse. No se leyó secreto ni se modificó Firebase/Vercel/IAM.
- Suite Platform Security: 72/72 con proyecto demo y puertos aislados; necesitó un secreto aleatorio temporal solo para Functions Emulator y se eliminó junto con la configuración temporal. `build:functions-core`, `build:rules`, `typecheck`, build Production, catálogo contractual, rutas free demo, ESLint focal y `git diff --check` pasan. El artefacto demo aislado reportó 79 archivos, cero sourcemaps y cero referencias prohibidas. Build mantiene aviso por chunks grandes.
- Auditoría NPM actual: raíz 11 entradas afectadas (1 crítica, 9 altas, 1 moderada); `functions` 0. La crítica de `@capacitor/android` afecta el contenedor Android, no el hosting web. Las alertas restantes están en el árbol Firebase/grpc y herramientas de build/test; no se aplicó downgrade mayor. Ver detalle en `docs/CODEX-C1-CLOSE-PR.md`.
- El aviso público sigue rotulado como borrador. Identifica responsable persona natural, PACHAX como nombre comercial, Cochabamba y correo de privacidad; no afirma una sociedad ni publica domicilio residencial. Publicación todavía requiere confirmar legalmente suficiencia del domicilio y el texto. Publicación del formulario también requiere despliegue autorizado de la Function y verificación de permiso efectivo al secreto.
- PR #2 abierta: https://github.com/pachaxbo-commits/pachax-platform/pull/2, head `413cf8e34480293d78deb728ad2dd240a342a9d6`, mergeable/clean. Vercel Preview protegido quedó READY para ese SHA: `https://pachax-mqo8ijvzw-pachaxbo-8256s-projects.vercel.app`. SSO está habilitado; Preview hereda variables Firebase Production y solo es adecuado para revisar visual/navegación, nunca para escrituras QA. La automatización Windows no pudo iniciar; no se declaró click-through. No se hizo merge ni deploy de Production.

## C1 — bloqueo explícito de demos y solicitudes mientras privacidad siga en borrador (27/10/2026)

- Continuación local sobre `codex/commercial-c1-close-pr`, HEAD base `b7f5e77eb9088aa98aad3b5c7e2005743e1c39de`. El estado de Demo ahora separa disponibilidad técnica, publicación comercial y decisión explícita `demoEnabledConfigured` de Admin. Los valores `demoEnabled:false` heredados sin marcador no ocultan demos ya disponibles; el interruptor guardado por Admin se valida y se proyecta independientemente en el snapshot público. Landing, selector Gastronomía y navegación de documento respetan la decisión explícita. La ruta técnica de Restaurante con salón continúa disponible por defecto, incluso si su estado comercial no está publicado.
- La recepción pública de solicitudes está cerrada por defecto en frontend y Function. La Function rechaza en Production antes de procesar datos o acceder a Firestore; únicamente los emuladores mantienen el bypass interno de QA. Publicar frontend o desplegar esta Function sin una modificación explícita de código no abre el formulario. La versión Production no fue modificada; hasta desplegar el guard, este cambio protege solo la candidata.
- Verificación Node 22: `build:functions-core`, `typecheck`, `build:emulator`, ESLint focal, rutas/demo 1/1, política de catálogo 29/29, guard servidor 1/1 y Platform Security 76/76 con Firebase Emulator en proyecto y puertos aislados. `git diff --check` pasa. El build conserva su advertencia preexistente de chunks grandes. No se desplegó ni se escribió en Firebase/Vercel Production.
- La opción Admin controla los accesos públicos desde landing/carruseles/modal; los artefactos estáticos ya publicados mantienen su URL técnica directa, que no puede revocarse dinámicamente sin cambiar ese hosting aislado. `GuidedTutorialsSection.tsx` también usa rutas fijas, pero se conservó intacto por la instrucción de no modificar tutoriales de Gemini. No se cambiaron reglas de Firestore; `firebase/firestore.rules` aparece modificado por el worktree pero su diff está vacío y queda fuera del commit.

## C1 — ajustes focales de acciones del catálogo (27/10/2026)

- Nightclub conserva el estado comercial/provisioning independiente, pero `demoStatus` ahora refleja que `/demo/nightclub` está implementada. El override explícito `demoEnabledConfigured=false` de Admin sigue bloqueando el acceso desde el catálogo; los valores legacy sin marcador no lo bloquean.
- Con el autoservicio aún cerrado, CTA secundarios de Nightclub y Retail llevan a Solicitar implementación por el WhatsApp oficial; Restaurante y Distribución llevan a Solicitar información por el mismo canal. La tarjeta A Medida muestra únicamente Cotizar a medida, usando el enlace oficial. No se crean cuentas, tenants, pagos ni suscripciones. Hamburguesa/Retail conservan Probar demo y Gastronomía conserva su selector Full/Empty.
- Chrome headless validó `/demo/nightclub` y el tutorial operativo existente. `test:landing-browser` pasó a 1440×900, 390×844 y 430×932; las pruebas focales de seguridad, rutas y CTAs pasaron 31/31, typecheck, ESLint focal, `build:emulator` y `git diff --check` pasan. El build estándar requiere seis variables Firebase no configuradas en este worktree; no se copiaron valores productivos. El build de emulador empaquetó 93 archivos de demos aisladas, sin sourcemaps ni referencias prohibidas. Se restauró el manifiesto generado para no incorporarlo.
- Solo se modificaron contratos públicos, catálogo C1, una política pequeña de CTA, pruebas y este checkpoint. No se tocaron tutoriales de Gemini/Darío ni servicios productivos.

## C1 — coherencia de CTA comercial en landing (27/10/2026)

- CTA de las plantillas especializadas (Restaurante con salón, Producción y Distribución y Nightclub & Lounge) usa ahora “Solicitar implementación” y abre el WhatsApp oficial con el nombre de la plantilla en el mensaje. Se alineó también el acceso especializado del hero y el CTA del bloque de planes.
- Restaurante Rápido y Comercio muestran “Ver planes” en sus accesos del carrusel principal; la tarjeta Retail del catálogo usa el mismo CTA. La navegación baja a `#planes` y selecciona el rubro solicitado (hamburger o retail). Ningún CTA de planes abre `/register`. La sección de planes no presenta precios estáticos: si no hay oferta publicada muestra el estado correspondiente y conserva la consulta por WhatsApp. No abre el formulario comercial cerrado.
- A Medida mantiene solo “Cotizar a medida” en su ficha y el banner conserva WhatsApp oficial. Los botones de demo y rutas no cambiaron.
- Pruebas en Chrome local: CTA de implementación personalizado en las tres tarjetas, WhatsApp, selección de Retail/Hamburger y CTA del hero, estado de A Medida y ausencia de `/register`; 1440×900, 390×844 y 430×932, sin overflow. Suites focales de acciones/demo 2/2, ESLint focal, typecheck, `build:emulator` y `git diff --check` pasan. Node disponible en esta máquina: v24.13.0 (no se afirma verificación con Node 22). Build produjo los artefactos aislados previos (93 archivos, cero sourcemaps y referencias prohibidas); el manifiesto regenerado se restauró y no se incluye.
- Trabajo sobre `codex/commercial-c1-close-pr`, HEAD base `fe6f15d24a596a32c92b33b16830c0e56888a321`; `origin/main` observado `1acac641e86eeefae751984ab4e458a250d82d4a`. No se tocó `main`, Firebase, Rules, Functions ni Production. Commit `ecb8df8a0a8f9bcf16045e5aa91f4573564afb77` publicado en la rama PR2. Vercel Preview `pachax-9krxiz3hg-pachaxbo-8256s-projects.vercel.app` quedó READY para ese SHA; sigue sujeto al SSO del proyecto. Sin merge, cambios en Production ni publicación de Functions/Rules.
# Admin Control Center completo — checkpoint vigente (28/10/2026)

- Trabajo aislado desde `origin/main` `9279e02a9b2df40a2bc50f3f826298b84967a7eb`, en `codex/admin-control-center-complete`. Admin reutiliza las secciones y contratos existentes; se conectaron publicaciones de plantillas/planes/extras/contenido/medios con catálogo público versionado. La proyección respeta publicación válida, oculta borradores, mantiene identidad/rutas/CTA canónicos y distingue una lista vacía válida de datos publicados. La ficha “Solución a medida” es editorial únicamente.
- Ediciones usan revisiones esperadas, transacción, auditoría y actualización coherente de revisión/snapshot público. Backend valida permisos Platform, campos editables y publicación. Frontend actualiza su estado solo tras respuesta del servidor. Sin planes/precios pagados publicados; alta autónoma, formulario comercial, cobros, Billing y entitlements pagados permanecen cerrados.
- Pruebas: `test:admin-control-center`, `test:commercial-config-seed`, `test:commercial-catalog-init`, `test:commercial-presentation`, Platform Security 76/76, Chrome autenticado contra emuladores, typecheck, `build:emulator`, ESLint focal y `git diff --check` pasan. Chrome comprobó guardar desde Admin y persistencia en Firestore, 390×844/1440×900 sin overflow horizontal. Build estándar quedó pendiente por falta de variables Firebase en este entorno; no se copiaron secretos. Node local v24.13.0, no Node 22.
- Informe detallado: `docs/ADMIN-CONTROL-CENTER-COMPLETE.md`. Commit `eabbaf70a0c8cc0c21304ac7c1657a1a00892a17` publicado solo en `codex/admin-control-center-complete`; PR #4 abierta contra main. Vercel Preview `https://pachax-app-git-codex-admin-contr-f1f4b3-pachaxbo-8256s-projects.vercel.app` está READY para ese SHA; al heredar la configuración Firebase del proyecto, limitar la revisión remota a navegación visual sin escrituras. `origin/main` sigue en `9279e02a9b2df40a2bc50f3f826298b84967a7eb`. Sin merge a main ni despliegues Firebase/Production.

## PR #4 — catálogo público con estados y respaldo editorial focal (28/10/2026)

- En `codex/admin-control-center-complete`, desde PR #4 `1b06e82223c10ce3f611f85669b9820568398c04`; `origin/main` consultado en `9279e02a9b2df40a2bc50f3f826298b84967a7eb`. Sin integrar main ni tocar Production.
- Causa: durante la primera consulta el store devolvía una lista vacía, que el Hero presentaba como cero publicaciones. El respaldo editorial tampoco tenía `commercialMode`, por lo que no se agrupaban sus fichas en los carruseles. Una caída del gateway en Preview puede deberse a que la clave App Check solo está configurada en Production; no implica despublicación.
- El store ahora mantiene las seis fichas editoriales oficiales como referencias únicamente mientras espera la primera respuesta o si esta falla; las cinco plantillas operativas y “Solución a medida” conservan rutas y agrupación. Una respuesta válida vacía del servidor sigue vacía. Planes y precios se obtienen exclusivamente de una respuesta de catálogo `ready`; error de conexión indica que no se pudieron verificar y no se convierte en “sin ofertas aprobadas”. El CTA a medida se muestra solo si la ficha existe en el catálogo efectivo. Se añadieron mensajes discretos de referencia y estados loading/error/empty.
- Validación con Node 24.13.0: `typecheck`, `build:emulator`, `test:commercial-presentation`, navegador Chrome `test:public-catalog-fallback-browser` en 1440×900 y 390×844, ESLint focal y `git diff --check` PASS. En ambos viewports el navegador comprobó seis tarjetas e imágenes, carruseles 3+2, selectores de plan, CTAs, ausencia de precios de referencia y de overflow. Con configuración Firebase ausente, el gateway no hizo peticiones externas. La prueba de dominio comprobó que el catálogo válido vacío no activa el respaldo.
- Sin escrituras de Firebase, sin cambios a App Check, Firebase, IAM, Rules, Functions, secretos, registro, formulario ni Production. Pendiente el Preview actualizado de PR #4 y revisión visual del propietario; no se fusiona.

## PR #4 — fichas completas para Restaurante Rápido y Comercio sin planes (28/10/2026)

- Continúa sobre `codex/admin-control-center-complete` desde `753b4791601a1c89ace8ef716edbd639f4808834`; sin sincronizar ni alterar otros worktrees o `main`.
- `TemplatePricingSection` ahora muestra para Restaurante Rápido y Comercio una ficha informativa cuando hay plantilla pública pero no hay plan aprobado. Título comercial, descripción y capacidades se derivan del registro canónico `BusinessTemplateRegistry`; no se muestran tiers, promesas de multibranch ni precios estáticos. Incluye el estado discreto “Planes y precios en preparación”, demo por la ruta pública permitida y “Consultar planes” por WhatsApp con el nombre del rubro. Si Admin desactiva explícitamente la demo, su CTA no se ofrece.
- Mensual/Anual y los niveles se muestran únicamente cuando el catálogo listo contiene planes aprobados para la plantilla seleccionada. Con plan publicado se conserva la ficha original de precios/funciones; sin plantilla en una respuesta válida vacía no se inventa una ficha publicada.
- Pruebas Node 24.13.0: typecheck, build:emulator, `test:commercial-presentation`, Chrome `test:public-catalog-fallback-browser` (1440×900 y 390×844), ESLint focal y diff-check PASS. Chrome verificó ambas fichas, imágenes/carruseles, selectores de plantilla, CTA WhatsApp personalizado, controles de oferta ocultos, ausencia de precios y overflow, y gateway no disponible sin peticiones externas.
- Firestore Emulator en el proyecto ficticio `demo-pachax-platform` pasó la suite de inicialización/publicación/despublicación del catálogo: revisiones coherentes y el plan publicado se agrega y retira; no se usó Production. Las pruebas de presentación verifican los estados `editorial`, `loading`, `unverified`, catálogo vacío confirmado y retorno a `published` con un plan aprobado. El formulario, altas públicas, Firebase Production, Functions, Rules, IAM y App Check permanecen intactos.
- Prueba adicional: la desactivación explícita de Restaurante Rápido en Admin suprime solo su CTA demo; Comercio conserva su ruta habilitada.

## Alta asistida desde Admin — rama de revisión (28/10/2026)

- Admin PR #4 se integró mediante merge normal. `main` quedó en `212a373f9d98c8955a4a5b3209a23ced5724c26d`; `platformGateway` se actualizó selectivamente a Cloud Run revision `platformgateway-00004-vib` antes del merge. Vercel `pachax-app` Production está READY para ese SHA. Verificación de solo lectura en navegador: Admin informa seis plantillas activas y cero planes publicados; la landing muestra cinco plantillas operativas más “Solución a medida”, con “SIN OFERTAS PUBLICADAS”. No se escribieron datos ni se publicaron Rules u otras Functions.
- La nueva rama `codex/admin-assisted-onboarding` parte del nuevo `main` `212a373f9d98c8955a4a5b3209a23ced5724c26d`. Añade en Admin una pestaña solo visible para Platform Owner y una acción nueva en `platformGateway`, protegida de nuevo por rol Owner en servidor. El listado se deriva de las plantillas con aprovisionamiento técnicamente disponible. `tenantGateway.createTenant` y `completeOnboarding` siguen cerrados al público.
- El flujo reserva operación/nombre de empresa de manera transaccional, rechaza colisiones, valida entradas y genera identificadores en servidor. Provisiona tenant/sucursal/roles/membresía/perfil/enlace y auditoría en estado pendiente; activa el acceso en una transacción separada después de verificar la identidad. Incluye bootstrap específico para Distribución/Nightclub. Reintentos con mismo UUID y payload son idempotentes; payload distinto o estado parcial inconsistente falla sin sobrescribir. No crea planes, pagos ni entitlements. Para cuentas nuevas genera enlace Firebase de configuración de contraseña de un solo uso, devuelto a Admin sin persistirlo; para cuentas existentes vincula el UID sin cambiar su contraseña. Las colecciones internas de operación/reserva están denegadas por Firestore Rules a clientes.
- Documentación del flujo y recuperación: `docs/ADMIN-ASSISTED-TENANT-ONBOARDING.md`. Cambios locales listos para PR; aún no fusionados ni desplegados. No se crearon tenants/usuarios en Production.
- Verificación en Node disponible v24.13.0 (el runtime local solicitado por Functions es Node 22, no disponible): `npm run typecheck` PASS; `npm run build:emulator` PASS con valores ficticios locales y proyecto demo, cero artefactos de producción; ESLint focal de TSX/Functions/tests PASS; `test:assisted-tenant-onboarding` PASS (10 assertions); `test:admin-control-center` PASS; `test:platform-security` PASS (76/76); `build:functions-core`, `build:rules` y `git diff --check` PASS. Build estándar no se ejecutó con variables de Production; la compilación equivalente aislada de emulador sí pasó. Se mantiene la advertencia de chunks grandes existente.
- La prueba Platform Security necesitó el override local ignorado `functions/.secret.local` con un valor exclusivamente ficticio de emulador; se eliminó al finalizar. La suite no accedió a Secret Manager real.
- Corrección de revisión React: el UUID de reintento estaba en un `ref` leído durante render. Se movió a estado React para bloquear edición y conservar la misma clave de idempotencia tras fallos sin romper las reglas de hooks.
- Pendiente para piloto: revisión/autorización de la PR y su Preview; después, decisión explícita de merge/deploy. Para el primer tenant real se requieren datos confirmados del cliente y verificación/entrega del enlace de configuración por canal privado confiable. No crear QA real en Production.

## Hotfix C1 — disponibilidad del catálogo público (28/10/2026)

- En la rama aislada `codex/commercial-catalog-quota-hotfix`, basada en `origin/main` consultado `b9f47ceef408949cccb1a1a88a7946f61fe867f6`, se confirmó por lectura agregada que un 429 productivo reciente coincidió con el máximo diario previo de catálogo (300); el contador del minuto de esa solicitud no había llegado a 20. No se identificaron ni documentaron IPs, HMACs ni secretos. La política anterior contaba cada lectura por IP y compartía cuota entre visitantes de NAT; se separó del límite estricto de envíos comerciales.
- `getCatalog` conserva App Check obligatorio, solo el snapshot sanitizado publicado, límites de tamaño y validación/reparación acotada de revisiones. Ahora hace caché en memoria por instancia, valida `publicCommercialCatalogMeta.revision` antes de servirla y fuerza reconstrucción tras publicaciones/despublicaciones; no usa TTL que deje visibles ofertas retiradas. El secreto sigue ligado a la Function y se usa para los envíos, que mantienen su límite HMAC de 8/día y cierre servidor-side; `getCatalog` ya no necesita resolver el secreto.
- El store público comparte solicitudes simultáneas, evita recargas repetidas tras quedar listo y filtra/debouncía eventos `storage`; un cambio comercial en otra pestaña fuerza comprobación nueva de revisión.
- Validación en Firestore Emulator aislado: 64 lecturas concurrentes/repetidas bajo escenario de IP compartida, inicialización, caché estable, publicación/retiro e invalidación, reparación limitada y fallo cerrado ante inconsistencias: PASS. `createSingleFlight` 2/2, cierre de formulario PASS, Platform Security 77/77 (incluye límites de envíos conservados), Functions/Rules build, typecheck, build:emulator, ESLint focal y `git diff --check`: PASS. Node local 24.13.0; Functions Emulator avisó que el runtime esperado es Node 22. El build conserva advertencia histórica de chunks grandes.
- No se desplegó, escribió ni modificó Production, Vercel, IAM, App Check, secretos o Rules. No se borraron contadores históricos. Informe: `docs/COMMERCIAL-CATALOG-429-HOTFIX.md`. Pendiente publicar una rama/PR y revisar Preview; no integrar ni desplegar hasta autorización.

## PR #6 — deduplicación de inicialización en frío (28/10/2026)

- Corrección aprobada: el registro de una lectura pendiente ahora incluye `pendingRevision`, clave que comprueba el deduplicador. Se añadió una aserción del emulador que lanza ocho consultas simultáneas con Firestore vacío y exige una única invocación transaccional.
- Suite pertinente `test:commercial-catalog-hotfix`, build de Functions, `typecheck`, build de emulador, ESLint focal y `git diff --check`: PASS. Platform Security: 77/77, incluyendo el formulario cerrado y límites HMAC de envío intactos.
- PR #6 se actualizó en `codex/commercial-catalog-quota-hotfix`; revisión Vercel en proceso antes del release autorizado. No se escribieron datos ni se tocaron Functions, Rules, IAM, secretos, App Check o Vercel Production durante esta verificación.

## Billing Core manual V1 — candidata local (28/10/2026)

- Rama aislada `codex/billing-core-manual-v1`, desde `origin/main` `734aa372f8a2f2153ac203bf6fc33892367b8f52`. Implementa captación interna desde WhatsApp, cotizaciones, contrato con snapshot inmutable, cargos iniciales y de renovación, registro/revisión manual de pagos y suscripción. La recepción pública continúa cerrada; no hay pasarela, webhook, cargo automático, ni activación de entitlements pagados.
- El alta asistida ahora exige un contrato validado y cargo inicial íntegramente conciliado; la transacción vuelve a verificar el saldo antes de activar tenant/propietario. `billingEnforcement` se activa solamente en tenants nuevos con contrato; tenants legacy sin el campo conservan el comportamiento actual. Hamburger y Retail siguen no provisionables en esta entrega.
- `test:billing-core`: 11/11 aserciones con Auth/Firestore Emulator aislados (`demo-pachax-billing-v1`, puertos propios); cubre permisos, idempotencia, parciales, referencias duplicadas, aceptación, activación solo pagada, tenant isolation, Rules, renovación y legacy. `test:assisted-tenant-onboarding`: 11 aserciones PASS. `test:platform-security`: 77/77 PASS con `.secret.local` temporal ficticio ignorado; archivo retirado tras la prueba. `build:functions-core`, `build:rules`, typecheck, `build:emulator`, ESLint focal y `git diff --check` PASS. El build estándar no se ejecutó por falta de configuración Firebase Production en el entorno; Functions Emulator usó Node 24.13 aunque el proyecto declara Node 22.
- `test:platform` ejecutó 229 pruebas: 228 PASS y una falla previa no relacionada con Billing en `tests/publicTemplateCatalog.test.ts`, donde el fallback actual devuelve `hamburger` pero la expectativa versionada omite esa ficha. No se alteró el catálogo dentro de este bloque.
- Sin tenants reales, usuarios reales, escrituras en Production, push, Preview, merge o deploy. Entregable local aún sin commit. Antes de crear Preview/PR revisar aislamiento de Firebase del deployment. Informe funcional: `docs/BILLING-CORE-MANUAL-V1.md`.
- Siguiente entregable será una rama independiente para la habilitación técnica de Hamburger y Retail, después de respaldar/commitear Billing V1. No se integrará ni desplegará ninguno de los bloques sin autorización explícita.

## Correcciones de revisión PR #7 — enforcement y extras (28/10/2026)

- En `createManualCommercialIntent`, la lectura transaccional ya separa el snapshot opcional del plan de los extras; se verifican solicitudes sin plan con uno y varios extras.
- La política de vencimiento es período pagado más 7 días de gracia. Activación y renovación persisten `billingAccessUntil`; Rules y Functions permiten solo `active`/`overdue` dentro del límite, y deniegan al vencer o ante `pending`, `suspended` y `cancelled`. Admin proyecta `grace`/`expired` en lectura, sin scheduler ni escrituras históricas.
- `billingEnforcement != true` conserva expresamente el comportamiento legacy: no se cambian ni migran las siete empresas existentes.
- Verificación focal de `test:billing-core`: 14 aserciones PASS, incluyendo acceso directo Firestore, `tenantActor`/ajuste de configuración y worker de Distribución; extras sin plan; y estados efectivos visibles para Admin. `build:functions-core`, `build:rules`, typecheck y `build:emulator` PASS. Build estándar no se ejecutó: faltan variables Firebase del entorno productivo; no se copiaron ni usaron secretos. ESLint focal se ejecutó sin reporte de errores. `git diff --check` pendiente al cerrar commit.
- No se integró, publicó Preview ni desplegó. Candidato PR #7 aún requiere actualizar su rama remota y validar Preview; PR #8 debe incorporar este commit y repetir pruebas Retail/Comercio. No hubo escrituras fuera de `demo-pachax-billing-v1`.

## Billing comercial — cotizaciones exclusivamente mensuales (29/10/2026)

- En `functions/commercialBilling.cjs`, `saveCommercialQuote` permite que una cotización de ciclo mensual omita la anualidad o la deje vacía; el servidor la normaliza a 0 y exige únicamente un importe recurrente positivo para el ciclo seleccionado. El ciclo anual conserva validación positiva de anualidad. La idempotencia transaccional y los snapshots se mantienen.
- `CommercialIntentsSection` ya no dice que Billing/activación estén deshabilitados: informa aceptación, pago manual verificado y alta asistida. La anualidad aclara que es opcional para ciclo mensual.
- La prueba emulada `test:billing-core` cubre contacto WhatsApp sin plan, cotización mensual sin anualidad, rechazo del ciclo anual con precio cero, aceptación, contrato, pago manual confirmado, alta asistida y acceso Auth del propietario.
- Cierre actual: interés público y registro autónomo continúan cerrados. Los niveles comerciales no conceden entitlements técnicos; los beneficios deben ofrecerse solo como términos comerciales, sin prometer límites o capacidades no aplicados por el backend.
- Verificación Node 22: Billing Core 15/15 y alta asistida 13/13; typecheck, ESLint focal, build:functions-core, build:rules, build:emulator y diff-check PASS. Build estándar requiere variables Firebase, por eso se validó el build emulador aislado. Rules y Functions productivas sin cambios.
- Candidata local basada en main 8835a755; pendiente PR/revisión. Sin push, merge ni despliegue de esta corrección.

## Planes y Capacidades Core V1 — candidata independiente (29/10/2026)

- Rama `codex/plan-capabilities-core-v1`, desde `origin/main` `89077802713dcaa4de94316ade431dd7ed953b31` (PR #10 ya integrado). Ningún cambio sobre Encomiendas/Gemini ni sobre `main`.
- Se añadió `capabilitiesV1` versionado para límites de usuarios/productos/sucursales y funciones de reportes, recibos e impresión. Admin/Billing valida la capacidad, conserva snapshots inmutables en cotización/contrato/suscripción y el alta asistida aplica el snapshot y crea `commercialUsage/active`.
- Enforcement transaccional de cuotas de usuarios y productos en las operaciones backend de las plantillas habilitadas. Tenant legacy sin `billingEnforcement: true` no recibe migraciones ni enforcement. Las escrituras directas de productos quedan denegadas en Rules para tenants con enforcement; Distribution usa `tenantGateway`.
- Solo `reports.basic` está cableado; reportes detallados/exportación, recibos, impresión y capacidades por plantilla se rechazan para publicación hasta tener integración y pruebas end-to-end. V1 conserva máximo 100 usuarios, 200 productos y 1 sucursal; Free no se puede publicar. Retail necesita paginación/búsqueda antes de ofrecer 500 productos. No se eliminan datos al bajar límites.
- QA focal detectó y corrigió: contexto de snapshot de tenant faltante en guards de producto Restaurant/Nightclub; cambio de plan que leía `contract.data()` en un objeto plano; operación Distribution que quedaba en cola al superar cuota; fixtures anteriores sin contrato de capacidades; y una aserción de estado incorrecta. `test:billing-core` 16 aserciones PASS (incluye límites de usuarios/productos, cambio de rol, baja/reactivación, archive/reemplazo, renovación e idempotencia); `test:commercial-capabilities` PASS (concurrencia de usuarios/productos, archivo, legacy y Rules); `test:assisted-tenant-onboarding` 13, `test:retail-tenant` 12, `test:restaurant-backend` 57, `test:nightclub-orders-backend` y `test:distribution-universal-e2e` 21 comprobaciones de rubros, además de `test:admin-control-center` y `test:platform-security` 77: PASS. Platform Security usó únicamente un secreto aleatorio ficticio temporal en archivo local ignorado, eliminado tras la prueba. La revisión final usa Node 22.23.4 vía `npx`, sin modificar dependencias del repositorio.
- La inspección de Vercel confirmó que Preview apuntaba a Firebase Production. Para impedir despliegues inseguros, se deshabilitó de forma reversible el auto-deploy Preview de `pachax-app` y se verificó `previewDeploymentsDisabled=true` por API; no se tocaron variables ni Production. La inspección de proyectos Firebase no encontró `pachax-staging`; su creación y cualquier facturación quedan pendientes de aprobación. Se añadió además una guarda de build fail-closed que requiere huella completa de staging (Firebase, App Check y endpoint del bot) para `VERCEL_ENV=preview`.
- Documentación del contrato y preflight: `docs/PLAN-CAPABILITIES-CORE-V1.md`. Plan Core quedó en commit local `31cb469`; el auto-deploy Preview permanece deshabilitado para todas las ramas hasta crear/configurar staging. No hubo push, Preview ejecutable, merge, deploy Firebase ni cambios a empresas reales. PR se puede publicar ahora sin Preview inseguro; la certificación remota y posterior habilitación de previews requieren staging aprobado/configurado.

## PR #12 — correcciones focales de capacidades y Retail (29/10/2026)

- En rama `codex/plan-capabilities-core-v1`, cambio de plan ahora deriva el negocio del snapshot canónico del contrato, incluido el caso manual sin plan, y valida la plantilla destino. Cotizaciones manuales aplican ajustes de extras sobre capacidades explícitas; cada ajuste se contabiliza una vez.
- Retail incorpora archivado transaccional no destructivo con permiso `products.manage`, motivo, auditoría e idempotencia; los productos archivados salen del catálogo operativo y liberan un cupo. La UI permite reactivarlos y `restoreProduct` restaura el contador de forma concurrente segura. Se añade índice `retailProducts(branchId, active)` para las consultas de activos y archivados.
- Node 22.23.4: `test:billing-core` 16 aserciones, `test:retail-tenant` 13 y `test:commercial-capabilities` con concurrencia, Rules y compatibilidad legacy: PASS. Typecheck, build Functions, build Rules y ESLint focal: PASS. Sin Production, merge ni despliegue.
- PR #12 permanece draft. Previews siguen deshabilitados hasta completar Staging; no se tocaron PR #11/Encomiendas ni datos reales.

## PACHAX Reportes Core V1 — PR draft #14 (30/10/2026)

- Rama `codex/reports-core-v1`, basada en `main`/`origin/main` `6950552f647d867fc7bb31c393049ab7e1b721ea` tras el release de Documents Core V1. PR draft #14: https://github.com/pachaxbo-commits/pachax-platform/pull/14. HEAD remoto/local `cdc4330779ca771269cf6016a56b0501d0f3ece8`; main no cambió. Vercel API confirma `previewDeploymentsDisabled=true` en `pachax-app`; no se generó Preview.
- Añade `BusinessReportV1` versionado, rangos inclusivos en zona horaria IANA, identidad de empresa/sucursal, contrato de integridad que bloquea exportaciones parciales y exportadores compartidos PDF/XLSX/PrintEngine. Los accesos de exportación validan en `tenantGateway` el miembro activo, `reports.read`, sucursal y capacidad del plan. El tenant legacy sin `billingEnforcement` conserva compatibilidad.
- Comercio obtiene consulta de ventas por fecha y cursor estable en páginas de 100, filtro por sucursal, resumen de pagos y desglose opcional; bloquea totales/exportación hasta agotar páginas y limita la consulta a 10.000 registros. Se usa el índice ya existente `retailSales(branchId ASC, createdAt DESC)`; no se cambiaron índices.
- Restaurante Rápido y Restaurante con salón comparten el adaptador canónico Restaurant: ventas pagadas por período, productos, movimientos de insumo existentes y exportación/impresión común. No se estiman costos. La fuente de movimientos tiene límite de 100; al alcanzar el tope, la UI oculta sus totales y explica la limitación, y bloquea exportación/impresión. Ventas vienen de la consulta separada de órdenes, sin límite configurado. Todavía falta paginación histórica de movimientos para escalar.
- Nightclub conserva sus cálculos y listeners actuales; exportación se bloquea cuando toca topes existentes de historial. Distribución conserva cálculos/conciliación; adopta contrato e identidad/exportación común con autorización server-side. Encomiendas sigue como adaptador futuro sin modificar trabajo de Gemini.
- La primera compilación detectó que `reportAuthorization` importaba el gateway productivo dentro del artefacto aislado de demos. Se añadió un adaptador virtual solo al build demo aislado: las demos no incluyen el gateway productivo; el build de aplicación comercial conserva la autorización de servidor. El segundo `build:emulator` pasó y el auditor del artefacto encontró 95 archivos, cero sourcemaps y cero referencias prohibidas.
- Node 22.23.4: `test:reports-core` 5/5; `test:documents-printing-core` 10/10; Restaurante 117/117; Nightclub 97/97; Distribución (59 pruebas financieras más suites de fecha/paridad/catálogo/serialización); `test:retail-tenant` 15 aserciones; `test:commercial-capabilities` matriz de cinco plantillas, autorización/roles/sucursal, compatibilidad legacy y cuotas: PASS. `typecheck`, `build:functions-core`, `build:emulator`, ESLint focal y `git diff --check`: PASS.
- ESLint focal: sin hallazgos en los módulos y pruebas nuevos de Reportes ni en las pantallas modificadas. Continúan hallazgos heredados fuera de las líneas añadidas en `browserDialogPrinterAdapter.ts` y `NightclubExperience.tsx`; no se desactivaron reglas ni se hizo refactor general.
- Dependencias de integración a revisar conjuntamente: `platformGateway`, `tenantGateway` y `processTenantOperation`, porque `commercialCapabilities.cjs` ahora acepta capacidades `reports.detailed`/`reports.export`; esa normalización es usada por cotizaciones, autorización y mutaciones de cuota. No se desplegó ningún servicio.
- Pendientes de certificación: QA visual autenticado sin Preview; historiales Restaurant/Nightclub paginados para periodos largos; prueba física de impresoras. La API de Vercel confirmó el bloqueo de nuevos Previews y se conservó la guarda fail-closed de build. Firebase Production, Staging, Firestore Rules, Storage, IAM, billing y datos reales permanecen intactos. No se tocaron los archivos de Encomiendas/Gemini.
- Revisión final focal: se corrigió la comprobación de completitud de movimientos Restaurant para evaluar el tamaño bruto del listener (100) antes de filtrar por período; así, un rango histórico vacío no aparenta estar completo si la fuente reciente está truncada. Al alcanzar el tope, la UI ya no muestra totales de inventario; deja explícita la limitación y bloquea exportación/impresión. Los totales de ventas permanecen visibles porque derivan de la consulta separada de órdenes, sin límite configurado. `test:reports-core` 5/5, typecheck, ESLint focal de los archivos corregidos y `git diff --check`: PASS. La paginación histórica sigue pendiente.

### Cierre focal solicitado en PR #14 (30/10/2026)

- Restaurant aplica el guard de fuente bruta (100 movimientos) tanto a PDF/Excel como a impresión, antes de filtrar fechas. Al llegar al tope se ocultan totales de movimientos/insumos y se bloquean las salidas; el reporte no se etiqueta `complete` desde una fuente truncada.
- El motor común imprime el resumen de forma explícita y deja todas las hojas en PDF/Excel. Descargar requiere `reports.export`; enviar a PrintEngine requiere `printing.manual`, comprobado en interfaz y servidor. Admin diferencia ambos permisos.
- Retail acepta 10.000 ventas solamente cuando el servidor confirma `hasMore === false`. El límite excedido y otra página pendiente permanecen incompletos.
- Nightclub atribuye cobros a `paidAt` y devoluciones a `refundedAt`, no a la apertura de cuenta. Incluye abonos parciales y métodos mixtos una vez, separa devoluciones y excluye reembolsos electrónicos pendientes. Fechas históricas ausentes o inválidas bloquean totales/exportación/impresión. El efectivo del turno actual se informa aparte.
- Node 22.23.4: Reports 8/8; Documents 10/10; Restaurant 117/117 + backend 57/57; Retail tenant 15/15; Nightclub 97/97; Distribution 59/59 + E2E de cinco rubros 21/21; commercial capabilities/Rules PASS; Platform Security 77/77. Typecheck, ESLint focal, build Functions/Rules, `build:emulator` y diff-check PASS. Un primer Security run falló por formato incorrecto de un override ficticio local; se corrigió y el rerun pasó. El archivo temporal se eliminó.
- No se modificaron Rules, índices, Functions productivas, recursos productivos, Staging, IAM ni despliegues. Preview continúa deshabilitado. Paginación histórica de fuentes capadas y prueba de hardware de impresoras siguen pendientes. Para el release se mantienen coordinados `platformGateway`, `tenantGateway` y `processTenantOperation`.

## Admin tenant dates — PR draft #15 (30/10/2026)

- PR #15 (`codex/admin-tenant-date-normalization`) conserva su alcance en normalizar `createdAt` de Firestore para la lista Clientes/Tenants. HEAD `960cc79263539a7dde034858055328c7124d33ac`, draft y mergeable sobre `main` `9c4809c42b1112c96c2f134679d09c18412716ff`. Una sesión autenticada Platform Owner en Chrome contra Auth/Firestore/Functions Emulators abrió la lista y mostró un tenant ficticio con `createdAt` Timestamp como fecha `2024-02-03`; el script limpia únicamente su fixture y restaura su configuración de emulador.
- `adminTenantDate.test.ts` 3/3, `test:admin-control-center-browser`, typecheck y diff-check PASS. No se cambió ni leyó/escribió ningún tenant productivo; el hotfix aún requiere revisión, merge y despliegue autorizados antes de corregir Admin Production.

## Frontera de ejecución aislada para reportes — rama `codex/report-demo-boundary` (30/10/2026)

- En main `9c4809c42b1112c96c2f134679d09c18412716ff` se reprodujeron las dos fallas focales de `test:platform`: `RestaurantReports.tsx` y `NightclubReports.tsx` importaban `isDemoModeActive` desde `src/demo/core/demoContext`.
- Los reportes ahora reciben `isolatedDemo` desde el modo explícito de su experiencia canónica (`RestaurantExperience.isDemo`; `NightclubExperience.mode` solo `demo`/`studio`). El valor predeterminado es false. La app tenant mantiene `tenantMode=true`/`isDemo=false`, conserva las validaciones server-side para empresa activa y capacidades, y no obtiene acceso por un tenant nulo. Demos y Studio conservan el contexto aislado existente. No se cambiaron permisos, Rules ni backend.
- Añadidas pruebas de frontera y de cableado de modo; `test:documents-printing-core`, `test:reports-core`, ambas pruebas de frontera y permisos sin tenant/restricted: 25/25 PASS. `typecheck`, `build:emulator` (incluye artefacto demo aislado de 95 archivos, 0 sourcemaps y 0 referencias prohibidas), ESLint focal en reportes/pruebas y `git diff --check`: PASS. El ESLint de archivo completo sobre `NightclubExperience.tsx` conserva errores preexistentes en otras líneas; la línea de cableado añadida no reportó error.
- El `npm run test:platform` amplio ejecutó 255 PASS/8 FAIL. Los dos asserts de frontera aquí corregidos pasan; las otras fallas ocurrieron en tests de PDF/PrintEngine con contexto/capacidad, `distributionPhysicalCycle` (dependencia `firebase-functions/v2/https` ausente en este worktree con solo `npm ci` raíz) y aserciones de aislamiento de impresora Nightclub. No corresponden a archivos modificados ni se persiguieron fuera del alcance focal; por ello no se declara toda la suite Platform en verde.
- Node local 24.13.0 (Functions espera 22); no se instaló Node alternativo. Rama sincronizada con `origin/main` `9c4809c42b1112c96c2f134679d09c18412716ff`. PR independiente pendiente de publicación/revisión; sin Preview, merge ni deploy.

## Catálogo público Production — lectura focal (30/10/2026)

- La landing de `pachax-app.vercel.app` se abrió una vez en Chrome normal, sin autenticación ni escritura. La primera instantánea todavía mostraba `Verificando`; después el estado cambió a catálogo confirmado: 3 plantillas especializadas y 2 de autoservicio publicadas, con `SIN OFERTAS PUBLICADAS` y `Planes y precios en preparación`, consistente con Admin en cero planes.
- Cloud Run `publiccommercialgateway`, en la misma ventana, registró una llamada Chrome normal con HTTP 200 y verificación `app=VALID`, `auth=VALID`. Una petición anterior Chrome normal registró 401 con `app=MISSING`; no hubo 5xx ni error de handler. La evidencia confirma que una llamada válida posterior completó el callable y la UI dejó la carga; el fallo 401 anterior fue una petición sin atestación, no una denegación de Cloud Run. No se reprodujo un bloqueo persistente de frontend ni se hizo hotfix especulativo.
- El formulario público permanece cerrado; no se publicaron planes, no se escribieron datos de negocio ni se modificaron App Check, secretos, IAM, Functions o Rules.

## Cierre del runner QA de Distribución — PR #17 (31/10/2026)

- Rama aislada `codex/first-client-qa-20261030`, basada en `origin/main` `e7f7197e7c16369c3e67360c406b526bf73c7403`; la rama y worktree `cambios-dario` permanecieron intactos. Las comprobaciones de escritura usaron `demo-pachax-platform` con Auth, Firestore y Functions Emulators; no se conectó a Production.
- Se corrigió `scripts/run-distribution-ui-release-gate.mjs`: la navegación CDP permite una compilación fría de Vite con timeout acotado; el cierre de Chrome intenta `Browser.close`, verifica el PID del proceso en Windows y aplica `taskkill /T` solo como fallback a los procesos Chrome que creó este runner. Todas las sesiones se cierran de forma idempotente; Firestore Admin, Firebase Admin, Vite y perfiles temporales se limpian en `finally`. El archivo de resultado se escribe después de limpiar y separa conteos y errores de limpieza; no usa `process.exit(0)`.
- Recorrido autenticado de navegador con emuladores terminó naturalmente: `firebase emulators:exec` código 0; 32 PASS, 1 PENDING MANUAL (impresora térmica física), 0 FAIL y cleanup PASS. La alta asistida se ejecutó desde la interfaz con fixtures ficticios de contrato y pago previo; no hubo cobro real. El propietario ficticio completó login y el recorrido Distribution (despacho, venta/crédito, retorno, recepción, cierre, recibo y reporte), con persistencia, móvil 390×844 y escritorio 1440×900.
- En Node 22.23.4, `test:platform` 289/289 PASS; `typecheck` PASS; `build:emulator` PASS (build principal, assets aislados de demos, auditoría sin sourcemaps ni referencias prohibidas y merge de assets); `git diff --check` PASS. El build produjo solamente la advertencia existente de chunks grandes. ESLint focal: el runner y el fixture helper pasan; las suites de recibos tienen 15 errores heredados (`no-useless-assignment`, `no-unused-vars`, `no-explicit-any`) en líneas ajenas a estos cambios, ya presentes en `origin/main`; no se modificaron ni ocultaron.
- Límites expresos: impresora física ESC/POS/Bluetooth pendiente de prueba en hardware real. La lista Clientes/Tenants de Production continúa pendiente de comprobación de solo lectura por el propietario: ir a `https://pachax-app.vercel.app/admin` → iniciar sesión como Platform Owner → `Clientes / Tenants` y confirmar que aparecen los siete tenants y que las fechas no muestran errores. No se usaron credenciales compartidas ni métodos alternativos de autenticación.
- La evidencia no afirma un cobro real: contrato y pago inicial fueron fixtures ficticios del emulador, creados para probar el alta asistida UI. El piloto real requiere contratación/pago manual autorizado, datos confirmados del cliente y entrega privada del enlace de acceso inicial. Ninguna Function, Rule, índice, Storage, plan, contrato, usuario o empresa productiva se modificó en este cierre.

## Cierre focal de QA comercial autenticado — seguimiento (31/10/2026)

- Rama `codex/five-template-commercial-qa-20261031`, HEAD y `origin/main` siguen en `791c60c8074b5444edec7ef8a21e605b898e81b0`. La rama Dario, Gemini, Production, Rules y despliegues permanecieron intactos. Node 22.23.4; todos los datos de esta comprobación estuvieron en Auth/Firestore/Functions Emulator con `demo-pachax-platform`.
- Desde Chrome headless real contra Vite `--mode emulator`, Platform Owner ficticio abrió Facturación, seleccionó un contrato/pago previo totalmente ficticio y creó por la UI una empresa Hamburger; el acceso de propietario se completó con el enlace de un solo uso de Auth Emulator y el owner autenticó después. Desde la interfaz creó un insumo, registró entrada de stock y creó un producto vendible con receta. Esas acciones y documentos persistieron en el emulador. Se confirmó que Restaurante/Hamburger lleva el inventario de venta mediante insumos/recetas: el primer runner buscó stock en el producto preparado y no lo encontró; eso fue una expectativa incorrecta del runner, no un defecto.
- El flujo de caja llegó a un turno abierto y se intentó el checkout desde POS. Una ejecución no observó ningún documento en `tenants/{tenantId}/restaurantOrders` tras 30 s; otra se quedó sin salida mientras reunía diagnóstico de emulador. La sesión terminó y se verificó que no quedaron procesos Chrome/Vite/Firebase ni puertos de emulador escuchando. No se capturó un error de UI/backend suficiente para atribuir un fallo al producto ni para aprobar venta, cobro, cocina, recibo o reporte Hamburger. Ese recorrido queda pendiente de reproducir con un runner corregido y evidencia del mensaje visible; no se declara PASS ni se abre una corrección especulativa.
- El script temporal `scripts/.tmp-commercial-ui-one-template.mjs` se eliminó. No se cambiaron módulos ni código funcional; este checkpoint es el único cambio local. No se generó PR artificial ni se hizo push/merge/deploy.
- Matriz vigente para el objetivo del primer piloto: Distribución conserva GO CON LIMITACIONES según el gate autenticado heredado de PR #17 (32 PASS, una impresora física pendiente; pago/contrato solo fixtures en emulador). Retail conserva evidencia previa parcial de owner, alta de producto, inventario, venta en efectivo con cambio y cierre de caja, pero siguen pendientes en este ciclo su usuario limitado, permisos denegados, reporte y recibo; GO CON LIMITACIONES para revisión y sin afirmar certificación completa. Hamburger, Restaurante con salón y Nightclub no reciben GO para piloto a partir de este seguimiento: sus recorridos autenticados transaccionales aún no se completaron aquí y no se confirmó un defecto de producto reproducible.
- Plan local de cinco accesos personales (no ejecutado en Production): reservar una sesión local única de emuladores solo en loopback; crear cinco tenants ficticios por Alta asistida con contratos/cargos de fixture y capacidades explícitas; usar una cuenta owner y al menos una cuenta de rol restringido por tenant; entregar cada acceso mediante enlaces de configuración de un solo uso de Auth Emulator al propietario en su equipo, nunca por chat; comprobar login, roles y empresa activa antes de operar; al terminar detener y reiniciar/resetear únicamente los emuladores locales y verificar sus colecciones/Auth. Para móvil, usar Chrome con viewport 390×844; un teléfono físico solo sería viable si se habilita expresamente un entorno aislado accesible en red, nunca Production. No hay cuentas QA productivas ni credenciales persistentes.

## Checkout Hamburger — diagnóstico y corrección focal (31/10/2026)

- El diagnóstico se ejecutó en `codex/five-template-commercial-qa-20261031`, basada en `origin/main` `791c60c8074b5444edec7ef8a21e605b898e81b0`. Firebase Auth/Firestore/Functions y Vite usaron únicamente `demo-pachax-platform` y puertos loopback dedicados. El proyecto demo impide conexiones no emuladas; no se usó Production, Preview, Staging ni datos reales. Las ediciones pendientes anteriores en `CONTEXTO.md` y `firebase/firestore.rules` se preservaron.
- Flujo: `CajaView` dispara `onSubmitOrder` → `RestaurantPOS` arma el pedido referencial de mostrador → `restaurantRepository.addOrder` llama `tenantGateway/restaurantCommand` → `executeRestaurantCommand` valida el tenant/rol, caja activa, catálogo, precio, receta y stock; una transacción crea `restaurantOrders`, `restaurantPayments` y movimiento de efectivo cuando aplica, descuenta receta, registra operación/auditoría e idempotencia. `restaurantOrders` es la colección correcta para verificar el pedido.
- Causa confirmada (C): el primer intento visible de Chrome, con Tenant Owner autenticado, turno abierto, stock suficiente, pedido de Bs 25 y pago efectivo, encontró Cobrar habilitado. `tenantGateway` respondió HTTP 400 `invalid-argument`, mensaje visible «Los pedidos de tipo mesa requieren especificar una mesa.» No se escribió pedido, pago, movimiento de caja ni descuento de receta; no hubo duplicado. El backend rechazaba cualquier `fulfillmentType: table` sin `tableId` antes de evaluar el modo counter-service, aunque Hamburger presenta un campo textual de punto de entrega cuando no hay mesas.
- También se encontraron defectos del runner (A), separados del producto: inicialmente Vite no recibió los puertos personalizados de Auth/Firestore Emulator y la comprobación de red interpretó dos eventos sin hostname como tráfico externo. Se corrigieron los puertos en la ejecución y se constató que las solicitudes HTTP a Auth, Firestore, Vite y Functions fueron a `127.0.0.1`; no apareció hostname de Firebase Production. El último runner terminó con código 1 únicamente después de completar y verificar las escrituras, porque clasificó dos eventos sin hostname como tráfico externo; su cleanup de emuladores fue normal. No se usó el timeout como diagnóstico.
- Corrección local: `restaurant.cjs` permite una referencia textual solo si el servidor identifica un tenant `hamburger_shop`/`counter_service` y el pedido está marcado como referencial; exige texto no vacío, conserva el rechazo para pedidos de mesa normales y persiste la referencia. `CajaView` deshabilita Cobrar si ese modo no tiene ID ni texto. La aplicación autenticada probó que Cobrar estaba bloqueado sin punto; con «Mostrador QA» quedó habilitado.
- Recorrido Chrome exitoso con Owner de tenant creado por Alta asistida en emulador: insumo y entrada de 100 unidades, producto de Bs 25 con receta, turno abierto, un solo clic en Cobrar. Resultado visible: cesta vacía y comprobante invocado; no apareció error. Firestore: una orden pagada/cerrada, un pago en efectivo por Bs 25, un movimiento `sale` de caja, un movimiento `sale` de receta (stock 100→99) y una operación confirmada por el Owner. Tras recargar, la orden pagada seguía persistida. Un reintento con el mismo operationId en prueba backend devolvió la orden existente sin duplicar pedido, pago, movimiento de caja ni inventario.
- Capturas: [antes de cobrar](C:/Users/fabri/AppData/Local/Temp/pachax-hamburger-checkout-mvwqovv9/before-charge.png), [después](C:/Users/fabri/AppData/Local/Temp/pachax-hamburger-checkout-mvwqovv9/after-charge.png). La UI no presenta texto de éxito persistente: vacía el carrito e invoca el ticket; la persistencia se comprobó en Firestore y tras reload.
- Validación Node 22.23.4: `restaurantOperations.test.mjs` 58/58 PASS; `build:functions-core`, `build:rules`, `typecheck` y `build:emulator` PASS. ESLint focal ejecutado sobre los tres archivos tocados; detecta 11 errores preexistentes de `CajaView.tsx` (incluido `any`, impureza `Date.now` y otros `any`), sin error en la línea cambiada. No se hizo refactor ni se deshabilitó lint.
- Limitación separada observada: el listener de movimientos de caja emite un warning de Rules («Property branchId is undefined») porque `subscribeCashMovements` no agrega el `_branchId` que ya recibe a su query y Rules restringe lectura por sucursal. No causó el rechazo del checkout ni la escritura transaccional; puede afectar la visualización del historial de movimientos y requiere revisión aparte antes de declarar certificada toda la conciliación de caja.
- Decisión del checkout: **GO CON LIMITACIONES** para el recorrido de pedido/cobro de Hamburger tras la corrección local; para el piloto integral, la lectura de movimientos de caja debe quedar resuelta/verificada antes de afirmar conciliación completa. La impresora física no se certificó. Los tres archivos funcionales/documentales continúan locales y pendientes de revisión; no hubo commit, PR, push, merge o deploy. No se trabajó en otras plantillas.
## Configuración empresarial e impresoras — cierre focal (31/10/2026)

- Rama `codex/five-template-commercial-qa-20261031`, HEAD base `791c60c8074b5444edec7ef8a21e605b898e81b0` (igual a `origin/main` al inicio y al cierre de la verificación). Se preservaron las ediciones locales previas de checkout Hamburger en `functions/restaurant.cjs`, `CajaView.tsx`, su prueba y el historial de este archivo. No se tocaron Production, Rules, Storage, Preview, Staging, `cambios-dario` ni ramas de Gemini.
- Caja Restaurante/Hamburger: `subscribeCashMovements` consulta por `branchId` y `shiftId`, conforme al contrato y a Rules existentes. La prueba autenticada del emulador verificó movimientos de la sucursal en vivo y tras recarga; consultas de otra sucursal y otro tenant fueron rechazadas. No se cambiaron Rules. Restaurante con salón conserva el mismo filtro y sus pruebas de backend/domain siguen pasando.
- Navegación: Restaurante Rápido y Restaurante con salón exponen Configuración para `settings.manage`, con enlace directo a Impresoras dentro de Configuración; cajeros no reciben administración de ajustes. Retail ahora tiene entrada Configuración protegida por sesión/tenant/sucursal y permiso `settings.manage`; reutiliza `BusinessIdentitySettings`, `PrinterSettingsView`, `tenantGateway/updateSettings`, `PrintEngineService` y el almacenamiento local por empresa/sucursal/dispositivo. Se añadió inicialización al cargar Retail para restaurar perfiles tras refresh. Retail solo ofrece impresión manual con `printing.manual`; no habilita impresión automática y la prueba de impresión no genera ventas/caja. El logo continúa sujeto al flujo existente y no se probó subida física de archivo.
- Chrome autenticado en Firebase Emulators `demo-pachax-platform`: Retail Owner guardó identidad comercial por `tenantGateway` y perfil manual local, ambos visibles tras refresh; no hubo overflow a 390×844 ni 1440×900. Hamburger Owner vio el movimiento de caja en vivo y tras reload y pudo abrir Configuración/Impresoras. Owner de Restaurante con salón pudo abrir ambas secciones. La suite de aislamiento pasó; los perfiles locales se probaron aislados por tenant/sucursal. No se certificaron impresoras físicas ni compatibilidad universal de drivers.
- Node `22.23.4`: `test:tenant-core` 78 checks PASS; Restaurant domain 117/117; Restaurant backend 58/58; Retail tenant 15 checks; Nightclub domain/reliability 97/97; Distribution 59 más suites focales; Documents/Printing 10/10; PrintEngine 1/1; `typecheck`, ESLint focal, `git diff --check` y `build:emulator` (verificar el último rerun tras la integración de la restauración de perfiles) PASS. El runner de navegador se ejecutó vía `firebase emulators:exec` y terminó código 0; limpieza de Chrome, Vite y emuladores completada. Las pruebas de escritura usaron exclusivamente datos ficticios en emuladores.
- Limitaciones: impresión lógica/diálogo del navegador no equivale a impresión física; no se probaron impresoras USB/Bluetooth/RawBT. La sección de configuración Retail se valida en UI/emulador, pero la subida de logo requiere prueba específica con Storage Emulator. No se añadieron contratos nuevos ni servicios paralelos.

## QA autenticado focal Nightclub — 02/11/2026

- Rama aislada `codex/nightclub-authenticated-qa-20261102`, basada en `origin/main` `7af63a17afc4b7459ece85005c5185e7b5f0480c`; Production, las siete empresas reales, `cambios-dario` y ramas de Gemini no se modificaron. Chrome/Vite/Auth/Firestore/Functions usaron únicamente `demo-pachax-platform` y puertos locales aislados.
- Chrome Tenant Owner ficticio completó configuración inicial, zona/mesa, producto, apertura de turno, dos rondas por Bs 60 y Bs 30, estados de barra/preparación/entrega, abono Bs 20, saldo Bs 40, reapertura, abono final Bs 70, cuenta cerrada y cierre de caja. Firestore confirmó dos rondas, dos pagos y dos movimientos `sale` únicos, subtotal/pagos Bs 90, saldo cero; cierre esperado/contado Bs 190, diferencia cero y `balanced`. Recargar mantuvo cuenta cerrada y turno cerrado.
- Bloqueo reproducible de primera operación: la consulta GET del documento ausente `nightclubOperatorContexts/{uid}` evaluaba `resource.data.branchId` inexistente en Rules; Chrome mostraba permiso denegado y la selección de caja no se habilitaba aunque `selectCashbox` creara contexto. En esta rama local se ajustaron solo las Rules fuente y generadas: el usuario autenticado puede hacer GET de su propio contexto si todavía no existe; si existe, sigue requiriendo acceso de sucursal. `build:rules` y el recorrido Owner en emulador pasaron. No hubo publicación de Rules.
- Bloqueador funcional de inventario: el producto unitario tenía `stockUnits=6`; enviar dos rondas por 3 unidades mostró “inventario actualizado”, pero tras ambas operaciones el producto seguía en 6, `nightclubRounds.consumption=[]` y no existían `nightclubInventoryMovements`. El backend de consumo por ubicación usa balances/recetas de inventario y no decrementa `stockUnits` directo. Por alcance y necesidad de un contrato de stock location-aware, se detuvo sin implementar un subsistema paralelo. Nightclub no queda certificado para piloto comercial hasta corregir este defecto P1 y comprobarlo.
- El panel de caja mostró cada cobro como salida negativa aunque los documentos y el cálculo de caja lo registran como ventas positivas. Conciliación persistida sí quedó correcta; la etiqueta del historial de movimientos es una discrepancia visual que debe corregirse antes de confiar en ese listado.
- Un usuario Mesero ficticio creado desde UI recibió navegación limitada sin Caja/Configuración/Usuarios; la suite backend autenticada verificó rechazos por rol/caja/sucursal/tenant. `npm run test:nightclub` 97/97 y `npm run test:nightclub-orders-backend` 15 bloques PASS con `demo-pachax-platform` (host Node 24; Functions declara Node 22). Responsive 390×844 y recibo/reporte no se validaron en este recorrido; impresión física no certificada.
- Estado local al cierre: solo cambios pendientes en `firebase/tenant-core.rules` y `firebase/firestore.rules`; no commit, PR, push, merge ni deploy. No hubo verificación de datos de Production.

- Validación de cierre Nightclub (02/11/2026, Node 22.23.4): `test:nightclub` 102/102 PASS; `typecheck` PASS; recorrido `test:nightclub-inventory-ui` PASS bajo `firebase emulators:exec`/`demo-pachax-platform` (el runner terminó con código 0); pruebas Firestore/FIFO y contexto de operador PASS; `build:functions-core`, `build:rules`, `build:emulator` y `git diff --check` PASS. El build regeneró el manifiesto estático por hashes de assets; se restauró ese artefacto porque no pertenece a este cambio.
- ESLint focal ejecutado sobre los archivos Nightclub: 34 errores en patrones/líneas preexistentes (`no-explicit-any`, una variable no usada y una llamada `Date.now` durante render); no se desactivaron reglas ni se amplió el alcance para corregirlos. Este control queda señalado como deuda heredada, no como PASS.
- Revisión Vercel de solo lectura: `pachax-app` informa `previewDeploymentsDisabled: true`; no se generó Preview. La rama de QA sigue local y no se integró ni desplegó. La impresora física permanece pendiente de hardware real.

## Billing Core Manual 2.0 — cierre de recorrido autenticado Admin (04/11/2026)

- Worktree aislado `C:/PACHAX-worktrees/billing-manual-2-20261104`, rama `codex/billing-manual-2-20261104`, base `origin/main` `72acc1649d781702fa8536061b3bdf3bdf49d24b`; siete commits de la candidata preservados. Esta verificación usó únicamente `demo-pachax-platform` y emuladores; no hubo conexiones/escrituras a Production.
- Se añadió `npm run test:billing-ui-lifecycle` (`scripts/test-billing-manual-ui-lifecycle.mjs`): Chrome autenticado como Platform Owner recorrió por Admin contacto ficticio → cotización mensual sin anualidad ni plan publicado → oferta/aceptación → contrato y cargo pendientes → referencia de transferencia ficticia `pending_review` → conciliación manual Owner → alta asistida de Hamburger. Firestore confirmó que la referencia no activa nada; tras la conciliación única, se creó exactamente una empresa con sucursal, membresía y suscripción activa. El secreto/contraseña de QA se genera en memoria; todos los fixtures se eliminan en `finally`.
- Una primera ejecución detectó carrera de carga del selector del cargo en el runner (se añadió espera por opción visible). La ejecución final completó con todos los pasos PASS y `firebase emulators:exec` código 0. No se observó defecto de producto reproducible. No se hizo login de navegador como propietario cliente en esta prueba; la preparación de enlace de acceso y la validación Auth del propietario se cubren por la suite `commercialBilling.test.cjs` para las cinco plantillas.
- Node 22.23.4: `commercialBilling.test.cjs` 29/29 PASS, `test:platform` 302/302, `test:platform-security` 77, `test:assisted-tenant-onboarding` 13; typecheck, builds Functions/Rules/emulador, ESLint focal del runner y `git diff --check` PASS. No se cambió el producto ni se abrieron formulario, registro público, cobros o planes.
- Vercel `pachax-app` fue comprobado en modo lectura: `previewDeploymentsDisabled: true`; además, las variables Firebase de Preview apuntan a Production, por lo que no se crea/activa Preview. El push autorizado de la rama puede producir PR para revisión, pero no debe generarse Preview ejecutable hasta aislar Firebase Preview. Sin cambios a Vercel/Firebase.
- Commit local de cierre `5e33c82b2badc87cc3bfbcdd4d1cc62bc94a3231`; PR draft #22: https://github.com/pachaxbo-commits/pachax-platform/pull/22. GitHub CLI confirma `MERGEABLE`, el SHA remoto coincide y no informa checks CI; las pruebas focales se ejecutaron localmente. Vercel API confirma `previewDeploymentsDisabled=true` y no hay deployment de esta rama. Sin merge, Preview, despliegue ni escrituras productivas. Los siete tenants reales permanecen intactos.

## Billing Core Manual 2.0 — integridad financiera focal PR #22 (04/11/2026)

- Sobre el HEAD original de PR #22 `cb9b501b81fc1f975f1a919bd9cb0404d0c8f1d4` se corrigieron: prepago mensual anticipado de varios períodos (sin solapar cobertura y con precio contractual/cambio programado); aplicación única de una renovación conciliada incluso con nuevos IDs y concurrencia; rechazo de una referencia conserva pagos ya confirmados y el vínculo de renovación mientras haya saldo; saldos inválidos se rechazan sin `Math.max` ni coerciones que oculten corrupción.
- QA autenticado detectó el portal de regularización permaneciendo abierto tras conciliarse el pago. Ahora el portal se cierra después de una actualización autorizada del gateway que confirma estado activo y fecha de acceso vigente; el botón manual y el refresco por foco/visibilidad/intervalo consultan el servidor. El caso quedó cubierto por recorrido real de Chrome con Admin y Tenant Owner ficticios; no hubo cargos ni escritura en Production.
- Se amplió `test:billing-manual-ui-lifecycle` para cubrir cotización mensual sin anualidad, contrato, referencia pendiente, conciliación y restauración de acceso desde portal. Se añadió espera del runner por el botón habilitado tras guardar aceptación; esa falta de espera era una carrera de automatización. Todos los datos de escritura se limitaron a Auth/Firestore/Functions Emulator con proyecto `demo-pachax-platform`; el emulador terminó con código 0.
- Validación final Node 22.23.4: `commercialBilling.test.cjs` 31 grupos de aserciones PASS; `test:platform` 302/302; recorrido autenticado `test-billing-manual-ui-lifecycle.mjs` PASS; `typecheck`, `build:functions-core`, `build:rules`, ESLint focal y `git diff --check` PASS.
- CI previo de PR #22 estaba vacío: el repositorio no tenía un workflow de GitHub Actions aplicable. Se añadió `.github/workflows/billing-core-pr.yml` con Node 22, permisos de solo lectura, sin secretos ni credenciales productivas; incluye typecheck, builds, pruebas Platform, Billing/emuladores y recorrido de UI autenticado. El primer check remoto queda pendiente del push normal de actualización.
- Estado al registrar este checkpoint: rama `codex/billing-manual-2-20261104`, base `origin/main` `72acc1649d781702fa8536061b3bdf3bdf49d24b`; `main` y Production intactos. La PR #22 sigue abierta, draft y mergeable antes de la actualización final. No se creó Preview por la protección existente. Actualizar la rama requerirá únicamente push normal a la rama de PR #22; no hacer merge ni deploy.

### PR #22 — ajuste de instalación reproducible del gate CI (04/11/2026)

- El primer workflow remoto falló en `npm ci` del proyecto raíz, antes de ejecutar tests: en Ubuntu npm exigía `@emnapi/core@1.11.3` y `@emnapi/runtime@1.11.3` como peers del binding WASM opcional de Rolldown, pero la instalación local Windows no los había registrado en el lockfile. No fue un fallo de Billing ni de sus pruebas.
- Se declararon ambos peers como dependencias de desarrollo y se sincronizó el lockfile; no se cambiaron dependencias de producción ni versiones funcionales. Node 22.23.4 con npm 11.6.2 validó `npm ci --dry-run` del root simulando Linux x64 y el `npm ci --prefix functions --dry-run`; ambos finalizaron código 0. `git diff --check` PASS.
- El workflow superó ambas instalaciones limpias, typecheck, build de Functions/Rules y `test:platform`; su primera ejecución de Billing terminó con código 127 porque el runner no tenía el Firebase CLI (`firebase: not found`). El workflow instala ahora `firebase-tools@15.5.1`, fijado a la versión comprobada localmente, sin autenticación ni secretos.
- El ajuste está limitado a `package.json`, `package-lock.json`, `.github/workflows/billing-core-pr.yml` y este registro. El run remoto `41938070823` para `fd37f60427e03ef9414373d12e00965774841825` terminó PASS en Ubuntu/Node 22: instalación limpia root/Functions, typecheck, builds, `test:platform`, Billing Emulator, ciclo UI autenticado y ESLint focal. El error anterior de CI era solo la ausencia del binario Firebase CLI; el nuevo workflow lo instala de forma fijada y sin autenticación. Se incluye `CONTEXTO.md` en los paths del gate para que el checkpoint final también obtenga check en su SHA.
- `main`, Production, Firebase, Functions y Rules permanecen intactos; PR #22 sigue draft y no se generó Preview.

### PR #22 — prepago anual y cambios de plan programados (05/11/2026)

- Se amplió `createRenewalCharge` para anticipos voluntarios multíodo mensual y anual dentro de las duraciones permitidas. Cada cargo fija ciclo, conteo y modo (`ordinary` o `advance_prepayment`), usa el precio contractual vigente y extiende cobertura desde el límite pagado existente. El prepago anual máximo de cinco años se probó; 4 años sigue rechazado por política. Renovaciones normales de un solo período mantienen la ventana de 30 días. Cargos pendientes no admiten cambiar a otra duración, y concurrencia/reintento reutilizan el mismo cargo.
- Un cambio programado crea la renovación con la tarifa, ciclo, capacidades y fecha de su snapshot de destino. La conciliación de pago falla cerrada antes de `effectiveAt`; hasta entonces no cambian plan ni capacidades del tenant. Después de la fecha, siguen requiriéndose todos los fondos conciliados para aplicar la extensión y el cambio. Admin muestra el ciclo/duración de destino y explica cuándo puede crearse la renovación; no habilita la acción antes de la fecha.
- El recorrido autenticado de Billing confirmó que el alta asistida no se enviaba porque el runner marcaba la primera casilla de la página, sin comprobar que fuera la confirmación de correo. `scripts/test-billing-manual-ui-lifecycle.mjs` ahora selecciona esa casilla por el texto de su etiqueta y verifica su estado; el recorrido termina con código 0. Fue un defecto de automatización, no de producto.
- Validación local después de instalación limpia (`npm ci` root y Functions invocados con Node 22.23.4/npm 11.6.2): `typecheck`, `build:functions-core`, `build:rules`, `test:platform` 302/302, `test:billing-core` 33 grupos de aserciones, `test:billing-ui-lifecycle`, ESLint focal y `build:emulator` PASS. El paquete demo aislado conservó 96 archivos, 0 sourcemaps y 0 referencias prohibidas. `git diff --check` PASS. La compilación conserva advertencias de tamaño de bundle ya presentes. `npm ci` informó vulnerabilidades de dependencias bloqueadas (24 raíz, 4 Functions); no se ejecutó actualización masiva ni se cambió el grafo de producción en esta corrección.
- Inspección de solo lectura de Production: `pachax-platform`, Functions en `southamerica-west1`; `platformGateway` ACTIVE `platformgateway-00011-qop`, `tenantGateway` ACTIVE `tenantgateway-00015-xin` y `processTenantOperation` ACTIVE `processtenantoperation-00006-huc`, cada una con 100% de tráfico en su revisión vigente. No se modificaron Functions, datos ni permisos. Vercel `pachax-app` permanece con Production READY en el SHA `72acc1649d781702fa8536061b3bdf3bdf49d24b`, SSO activo, `previewDeploymentsDisabled=true` y ningún deployment para la rama de esta PR. HTTPS GET de `platform.pachax.net/`, `/login`, demo Hamburger Full, demo Retail Empty y `pachax-app.vercel.app/` respondió 200 con validación TLS correcta.
- Diff de Rules contra `origin/main`: vacío. `firebase/firestore.indexes.json` conserva todos los índices y agrega solamente: `platformBillingCharges(contractId ASC, createdAt DESC)`, `platformBillingPayments(contractId ASC, recordedAt DESC)`, `platformBillingNotes(contractId ASC, createdAt DESC)`. La consulta de índices desplegados no encontró esos tres índices; deben crearse aditivamente y esperar `READY` antes del frontend que usa esas consultas. Las reglas productivas no requieren publicación por esta PR.
- Secuencia propuesta — no ejecutada: (A) autorización explícita y preflight de SHA/estado, Functions, Vercel e índices; (B) publicar únicamente índices aditivos y esperar `READY`; (C) desplegar `platformGateway` y `tenantGateway` desde el mismo SHA candidato; ambos importan el contrato compartido de Billing; no cambian `processTenantOperation`, otros gateways ni triggers en esta PR; (D) verificar ambos `ACTIVE`/100% y usar consultas de solo lectura, sin crear cargos; (E) integrar PR #22 solo tras autorización; el merge puede iniciar Vercel Production automáticamente; (F) verificar que el despliegue Vercel sea `READY` para el SHA fusionado, login/Admin/portal y demos sin operaciones comerciales; (G) si falla la creación de índices, detener antes de Functions/merge; si una Function se despliega y la otra no, congelar nuevas operaciones Billing y preferir completar ambas hacia delante con el mismo SHA; si falla frontend, restaurar el deployment anterior de Vercel y conservar backend e índices compatibles, sin borrar registros financieros. No revertir Rules ni borrar cargos, pagos o contratos.
- Datos que el propietario/Platform Owner debe aprobar o completar después del release: QR bancario oficial; titular, entidad y datos públicos de transferencia; WhatsApp oficial; instrucciones de pago; tarifas, moneda e importes; renovación, gracia y suspensión; tratamiento del comprobante y política de factura/recibo fiscal. No se inventaron ni guardaron esos datos. Formulario público, registro autónomo, planes no aprobados, pagos automáticos y cobros productivos permanecen cerrados/inactivos.
- El commit `69ed1f9adf1efe3af9f7fc5954c7b2f1359029a5` actualizó la PR draft #22 mediante push normal. CI `41959334133` terminó SUCCESS para ese SHA con instalación limpia, Node 22, typecheck, builds, Platform 302/302, Billing Emulator, recorrido UI y ESLint focal. GitHub anotó deprecaciones no bloqueantes de `actions/checkout@v4`/`setup-java@v4` y migración futura de `ubuntu-latest`; no falló ningún paso del workflow.
- Estado al corte: PR #22 abierta, draft, mergeable, base `main` `72acc1649d781702fa8536061b3bdf3bdf49d24b`; sin merge ni deploy. `previewDeploymentsDisabled=true` y la consulta Vercel no muestra deployment de la rama. Production continúa intacta.

### PR #22 — estabilización del envío de alta asistida en el gate UI (05/11/2026)

- El CI `41959690331` falló únicamente en la etapa de alta asistida: el formulario permaneció sin alerta y no apareció el tenant ficticio después del clic. El mismo fallo se reprodujo localmente. El runner hacía clic inmediatamente después de cambiar la casilla controlada por React; podía actuar antes de que React habilitara el botón, de modo que el navegador no enviaba solicitud a `platformGateway`. Los registros del emulador no mostraron una invocación de creación fallida.
- `scripts/test-billing-manual-ui-lifecycle.mjs` espera ahora a que la confirmación de correo se refleje, el formulario sea válido y el botón esté habilitado. En caso de otra falla, reporta estado del formulario, botón, confirmación y alerta visible. No hubo cambios al producto.
- El recorrido autenticado completo se ejecutó dos veces con Node 22.23.4, Auth/Firestore/Functions Emulator y `demo-pachax-platform`; ambos finalizaron con código 0, incluida creación asistida, contrato/suscripción, regularización y restauración del acceso. Los fixtures se eliminan al terminar; no se conectó a Production.
- La corrección y el registro se publicaron con push normal en `47e1774844686398c91490cecda3a6a9dc9923a2`. CI `41961279992` terminó SUCCESS para ese SHA: instalación limpia, Node 22, typecheck, builds Functions/Rules, Platform, Billing Emulator, recorrido UI autenticado y ESLint. El fallo de `41959690331` queda como antecedente corregido; no hay checks fallidos pendientes en el HEAD actual. PR #22 sigue abierta, draft y mergeable; base `main` `72acc1649d781702fa8536061b3bdf3bdf49d24b`. No se realizó merge, deploy ni cambio de Firebase/Vercel.

### Habilitación comercial — actualización sobre unidad anual (05/11/2026, checkpoint histórico)

- En ese corte, `origin/main` era `1e9b8d5ee10c5948c13c81f65bc8caef6cd45daf` y PR #25 seguía pendiente. La matriz, el SOP y el borrador de términos reflejaban entonces la convención candidata: anual = total por doce meses y equivalente mensual = total/12; esto no aprobaba importes ni autorizaba publicar tarifas.
- Los montos, moneda, descuentos, beneficios, implementación y cláusulas legales seguían pendientes de aprobación. Los textos eran borradores internos, sin datos personales, bancarios ni precios añadidos.
- Este checkpoint fue actualizado por la integración documental posterior; no representa el estado actual de PR #25.

### Corrección de unidad del precio anual — candidata de revisión (05/11/2026, checkpoint histórico)

- Rama aislada: `codex/commercial-annual-price-unit-20261105`, basada en `origin/main` `1e9b8d5ee10c5948c13c81f65bc8caef6cd45daf`. Convención: mensual = total mensual; anual = total de 12 meses; equivalente informativo = total anual / 12. Se añadió `annualPriceUnit: annual_total_12_months` como confirmación explícita para planes publicados. No se multiplican, convierten ni reescriben datos ambiguos; planes heredados sin confirmación conservan el precio mensual y no exponen el importe anual como oficial. No se recalculan snapshots, contratos ni cargos históricos.
- Admin presenta «Total anual por 12 meses», permite al Platform Owner confirmar explícitamente la unidad y muestra el equivalente /12 solo como información. Publicar un plan pagado requiere importe anual positivo y unidad confirmada. La landing presenta el total anual aprobado y el equivalente /12, y no ofrece el ciclo anual para planes sin marcador. No se alteró el diseño aprobado ni se publicaron precios.
- Functions validan y conservan el marcador en catálogo/plan. Contrataciones y cambios de plan a anualidad fallan cerrados para planes ambiguos; los ciclos mensuales heredados permanecen utilizables. Cotizaciones manuales anuales mantienen el total ingresado sin conversión, y las mensuales no requieren anualidad. Las pruebas cubren USD/BOB, publicación, catálogo, anualidad ambigua, anticipos, extras/descuentos, renovaciones y cambios de plan.
- Verificación final local Node `22.23.4`: `typecheck`, `build:functions-core`, `build:emulator`, ESLint focal, `test:commercial-catalog-contract`, `test:commercial-presentation`, `test:admin-control-center`, `test:billing-core` (34 grupos de aserciones) y `test:commercial-catalog-init` PASS. Los emuladores usaron exclusivamente `demo-pachax-platform` y `demo-commercial-catalog-hotfix`. El build de demos reportó 100 archivos, 0 sourcemaps y 0 referencias prohibidas. Persisten avisos de bundle grande/import dinámico en Expreso Punata; no se modificó ese módulo.
- Sin escrituras Production ni cambios de datos bancarios, Functions, Rules, índices, tenants, IAM o Vercel. No hubo sesión autenticada disponible para comprobar Admin Production; el Platform Owner debe revisarlo manualmente. Métodos bancarios permanecen deshabilitados y sin datos oficiales.
- En ese corte, los borradores seguían en la rama documental independiente y PR #24 estaba draft. Los métodos bancarios permanecían sin datos oficiales; quedaban pendientes aprobaciones comerciales y revisión legal/tributaria. Este estado es histórico: PR #25 ya está publicada según el estado confirmado para esta tarea.

### PR #24 — actualización documental posterior a PR #25 (06/11/2026)

- Se reconcilió la rama documental con `origin/main` `66bb907dd87c44cfd458368226ba1304bdb862e6`, conservando el historial previo de Billing Core, el rediseño público, las correcciones de scroll y la convención anual.
- Los borradores ahora describen el comportamiento publicado: importe anual como total por doce meses; equivalente mensual solo informativo; planes anuales sujetos a confirmación expresa de unidad y aprobación del precio; cotizaciones manuales mensuales pueden omitir anualidad; cobro manual sujeto a conciliación, sin pasarela ni pago automático; avisos de vencimiento internos, sin prometer notificaciones externas.
- Métodos oficiales de cobro, precios y condiciones siguen pendientes de aprobación. El registro autónomo y el formulario comercial público permanecen cerrados. Ningún documento de esta carpeta se sirve como condición pública aprobada; los cuatro continúan rotulados como borrador interno no vinculante.
- No se modificaron Production, Firebase, Vercel, Rules, índices, Functions ni otros worktrees. Solo se actualizaron documentos comerciales y este contexto en la rama de PR #24.

### Fase B — Centro interactivo de tutoriales de Comercio (06/11/2026)

- Trabajo aislado en `codex/pachax-retail-interactive-learning-center-20261106`, creada desde `origin/main` `ff159df5c1a9459723e82b10e8f7f42dee76a566`. No se reutiliza ni modifica el worktree de Billing, Restaurante o Nightclub.
- Se auditó el flujo aislado: `demo-isolated.html` monta `DemoOnlyApp` y `QuickRetailDemo`; el POS de demo usa productos/datasets locales y `src/core/sales.ts`. El pago solo crea estado de demo; gramos se ingresan manualmente; el resultado no imprime ni genera transferencias. Detalle en `docs/retail-learning-center.md`.
- Se implementan cinco recorridos con pasos ligados a eventos de controles reales, progreso completado/omitido/pendiente y objetivos semánticos: orientación, unidad, peso, cobro demostrativo y comprobante/nueva venta. Se añadieron controles de cantidad y resumen local de comprobante sin alterar contratos productivos. Al cambiar de guía se reinician filtros del catálogo y se conserva el carrito.
- Retail ya ofrece el botón nativo desde la demo independiente y desde el iframe de Tutoriales de la landing. En dataset vacío, los recorridos de venta se deshabilitan; los roles sin permiso de POS reciben indicaciones. No se importan Firebase, repositorios tenant ni gateways al bundle aislado.
- Resultado final: typecheck, ESLint focal, build aislado/emulador, guards y rutas, pruebas browser del POS y de la landing pasaron. Se cubrieron las nueve resoluciones, catálogo completo/vacío, roles, reinicio, recorridos de unidad/peso/cobro/comprobante, CTA desde landing, 0 solicitudes a Firebase Production y CSP `connect-src 'none'`. Evidencia en `docs/retail-learning-center-evidence/` e `integration-browser.json`.
- Cierre de Fase B: Cobro demostrativo ahora empieza agregando un producto manualmente; no crea líneas en nombre del visitante. Las pruebas inician cada recorrido desde un runtime nuevo a 390 y 1440 px, incluyendo cobro con carrito vacío, completar pago, dataset vacío, omisión, reinicio y cierre/reapertura conservando progreso. En móvil se revisan 320, 375, 390 y 430 px.
- No se desplegó Vercel Preview ni Production. Cambios pendientes de revisión en un PR borrador; no fusionar.


### Fase C — Plano interactivo de Restaurante (06/11/2026, revisión pendiente)

- Rama independiente `codex/pachax-restaurant-interactive-floor-redesign-20261106`, worktree propio desde `origin/main` `abf0bfe6bc0b16760704cee24694a98a7a98b350`. Las ramas relacionadas se auditaron en lectura; el commit documental local `8bff82e` sigue preservado en su rama y no fue incorporado automáticamente.
- RestaurantTables usa el plano canónico RestaurantFloorCanvas y mesas SVG con formas, capacidad, sillas y estados reales. Se conservan callbacks de cuentas, productos, cocina, solicitudes/reapertura y cobro. Se mantienen los objetivos data-tour y el administrador de mesas/sectores existente. Se incorpora selección, pan, zoom, ajustar vista y lista alternativa; móvil usa controles explícitos para editar y PC permite arrastre/teclado.
- Persistencia aditiva `RestaurantTable.layout` v1 y `layout.save` por floorAction: validación de tenant/sucursal/permisos, coordenadas, revisión optimista capturada al iniciar edición, transacción e idempotencia. No escribe estados de cuentas ni motor económico. El backend debe revisarse/desplegarse expresamente antes de publicar el frontend de guardado; no se desplegó Functions ni Rules.
- PASS local: TypeScript, ESLint focal, build emulador/aislado, dominio 118, backend de operaciones con nuevo bloque de layout, matriz browser de nueve anchos (touch/mouse, selección, cancelación, movimiento, guardado/recarga, apertura/productos/cuenta), formas mixtas y más de 30 mesas, tutorial, permisos y vacío/turno cerrado. Regresión landing vacío/sintético e integración Hamburger/Retail PASS. Cero solicitudes a Firebase Production en las pruebas de navegador y cero referencias prohibidas en bundle aislado. Node local 24; CI Node 22 pendiente del PR.
- Evidencia y contrato: `docs/restaurant-interactive-floor.md`, `docs/restaurant-floor-evidence/`. Production, Billing Core y Nightclub intactos. No hubo merge ni despliegue. Impresión física, pinza de zoom y dispositivos físicos simultáneos no certificados; concurrencia e idempotencia probadas en emulador.

## Cierre de publicación del mapa de Restaurante — 08/11/2026

- Corrección limitada para PR #31, aislada en `codex/restaurant-floor-editor-production-gate-20261108`, creada sobre el HEAD exacto de PR #31. El checkout activo de Expreso Punata y `cambios-dario` no se modificaron. La rama original del PR permanece en su worktree.
- Gate centralizado: el editor visual exige permiso administrativo y solo se habilita para Demo/Studio; para empresas reales `REAL_TENANT_FLOOR_LAYOUT_EDITING_ENABLED` sigue explícitamente en `false`. `layout.save` también se rechaza en el callback antes de llamar al adaptador. El permiso convencional mantiene intacta la administración del salón.
- El ajuste del plano usa el ancho útil y centra la distribución sin alterar coordenadas. En móvil conserva el desplazamiento táctil. Browser QA real con Chrome aprobó nueve resoluciones 320–1920 px, interacción touch/ratón, edición simulada, guardado/recarga local, selección, operaciones, tutorial y escenarios vacíos/roles; 0 requests de Production y 0 errores de navegador.
- Comprobaciones locales: TypeScript PASS; 122 pruebas de dominio PASS; ESLint focal PASS; build emulador PASS y guard del runtime aislado (100 artefactos, 0 sourcemaps, 0 referencias prohibidas); backend Restaurante 58/58 en emuladores; guard Preview 5/5; rutas demo 2/2; landing vacía/sintética 9/9 resoluciones cada una y fallback sin gateway PASS; integración demo/landing con Hamburguesa y Comercio PASS, `connect-src 'none'`, 0 solicitudes externas/Production; contratos Platform 302/302; Billing Core 34 assertions y ciclo UI PASS. El test CDP del mapa aprobó nueve anchos, interacción touch/ratón, edición demo, guardado/recarga, tutorial, operaciones y estados vacíos/roles; 0 solicitudes de Production y 0 errores de navegador.
- `npm run lint` global encuentra 467 problemas preexistentes fuera de los archivos de esta corrección; ESLint focal sobre todos los archivos cambiados sí pasa y es el gate del workflow de Restaurante. El entorno local usa Node 24; workflows de CI fijan Node 22. El PR apilado #33 ya se integró a la rama del #31; los tres workflows se están volviendo a ejecutar sobre el HEAD actualizado. El editor productivo queda cerrado hasta certificación futura en empresa QA autorizada. No se modificaron Functions, Billing Core, Nightclub ni configuraciones Firebase.

## Fase D.1 — mapa interactivo Nightclub & Lounge — checkpoint de desarrollo (08/11/2026)

- Trabajo aislado en `C:\PACHAX-worktrees\nightclub-interactive-floor-redesign-20261108`, rama `codex/nightclub-interactive-floor-redesign-20261108`, basada en `origin/main` `1eed54fcf9c604f8147394f0624e69da5d6f9545`. No se modificaron el workspace activo de Expreso Punata, `cambios-dario`, Restaurant, Retail ni Billing Core.
- `NightclubExperience` reutiliza una sola vista canónica. `NightclubZones` ofrece plano SVG por zonas, filtros/estados, lista, zoom, selección y detalle contextual, conservando callbacks de cuentas, reservas, rondas, clientes, entrega y fin de ocupación. Asientos/forma son convenciones visuales derivadas porque el dominio actual no tiene forma/coordenadas; no se inventó un contrato de backend.
- Editor solo Demo/Studio con permiso `floor.edit`; guarda localmente namespaced y ofrece arrastre, botones direccionales por teclado/touch, cancelar y volver a layout automático. Tenant no accede a claves ni editor. Persistencia entre dispositivos queda pendiente de contrato de servidor autorizado.
- Guía nueva `nightclub-floor-map`: selección sin mutación, filtros/estados, lectura del detalle, cuenta de práctica, producto y ronda sin cobro. Tenant permanece en modo explicativo. Se corrigió responsive del header operativo en móvil para evitar desbordamiento; mapa usa scroll horizontal local, no scroll de página.
- QA local: typecheck, 27 unit tests de mapa/tutorial y suite `test:nightclub` 110/110 pasan; prueba Chrome/CDP cubre zoom, lista, selección, detalle, pointer drag, teclado, localStorage Demo + reload, touch a 390, tutorial con apertura de cuenta y envío de ronda de práctica, y ausencia de requests Firebase/Cloud Production. Viewports revisados 320/360/375/390/430/768/1024/1440/1920; capturas reales en `docs/nightclub-floor-evidence/`. ESLint focal de mapa/tutorial/browser PASS; `NightclubExperience.tsx` conserva 16 errores preexistentes (`any`, pureza `Date.now`, `_mode`) fuera de los hunks cambiados. Build emulator con identificadores ficticios `demo-pachax-platform` PASS; artefacto aislado: 100 archivos, 0 sourcemaps y 0 referencias prohibidas. Guard demo aislado y rutas públicas 2/2 PASS; `git diff --check` PASS. Avisos de bundle grande/import ineficaz preexistentes durante Vite build.
- No se hizo push, PR, merge ni despliegue. Production y Firebase no fueron modificados. Riesgo conocido: formas del mobiliario son representación orientativa hasta que el modelo las persista; posiciones solo sobreviven en el navegador de Demo/Studio.

## Fase D.2 — correcciones finales del mapa Nightclub (09/11/2026, PR #35 abierto)

- Continuación aislada en el worktree `C:\PACHAX-worktrees\nightclub-interactive-floor-redesign-20261108`, rama `codex/nightclub-interactive-floor-redesign-20261108` desde HEAD D.1 `60e54ad1ff694e15c57a89ff2446eaaa4588ad8c`; `origin/main` verificado en `1eed54fcf9c604f8147394f0624e69da5d6f9545`. Sin cambios en ramas o worktrees ajenos.
- El plano ahora ajusta el tamaño a los datos: disposición compacta para 1–2 mesas, grupos balanceados hasta 6 columnas y altura adaptable en sectores densos. SVG y controles responden al ancho disponible; conservan desplazamiento y zoom. `Ajustar` calcula escala por límites del contenido y del viewport.
- Navegación de teclado en modo de edición: flechas mueven solo la mesa enfocada, Enter/Espacio selecciona, Escape cancela edición sin guardar o cierra el detalle. Fuera de edición las flechas no mutan posiciones; se preservan alternativas táctiles.
- Colisiones validadas sobre todas las zonas, comparando únicamente dentro del mismo sector, incluso al filtrar una zona. Persistencia local Demo/Studio con clave v2 estable por namespace; agregar/eliminar mesas conserva posiciones existentes y completa automáticamente mesas nuevas. Se migra la clave v1 solo si coincide exactamente el conjunto anterior; no es posible recuperar conjuntos v1 históricos que ya cambiaron porque ese formato no guardaba metadatos reversibles. Tenant no lee/escribe esta persistencia ni obtiene editor.
- Se añadió workflow dedicado `.github/workflows/nightclub-floor-qa.yml` con Node 22, TypeScript, ESLint focal, suite Nightclub, build emulador, guards de aislamiento/rutas, navegador Chrome con teclado/touch y artifact de capturas.
- QA local final: `npm run typecheck` PASS; `npm run test:nightclub` 114/114 PASS; ESLint focal PASS, incluido `NightclubTutorial.tsx`; `npm run test:nightclub-floor-browser` PASS para mapa, filtros, colisión en sector oculto, fit, flechas, Enter/Espacio/Escape, Demo persistente tras reload, mouse/touch, pasos del tutorial y viewports 320/390/1440/1920; build emulador/aislamiento 100 artefactos, 0 sourcemaps, 0 referencias prohibidas; guards Firebase 5/5 y rutas 2/2; `git diff --check` PASS. Capturas reales actualizadas en `docs/nightclub-floor-evidence/`, incluidas pantallas iniciales y mapa móvil 320/390 y escritorio 1440/1920.
- Se corrigió la prueba del POS para elegir un artículo habilitado y se ajustó la guía: el paso de navegación avanza al estar ya en el módulo destino, evitando pedir una navegación redundante después de abrir una cuenta. El workflow fija `TZ=America/La_Paz` para las pruebas de fechas de jornada; el primer fallo en UTC se debió a un test histórico dependiente de TZ. Commits D.2: `aa5845d`, `74d96e0`, `31b319e`, `b901ed7` y `be830bb`. El HEAD actualizado de la rama/PR #35 es `be830bb41fe6f431d1acc227a8ae2ecbd69382e1`; el CI final se ejecuta sobre este SHA. PR abierto como Draft, sin merge ni deployment; Production, Firebase, Functions, Billing Core, Restaurante y Retail intactos.
## Preparación comercial — primer pago y avisos de renovación (Fase D, 09/11/2026)

- Continuación en worktree independiente `G:/PACHAX-worktrees/commercial-first-payment-renewal-20261109`, rama `codex/commercial-first-payment-renewal-20261109`, apilada sobre el PR #38 (`55cff8d0ccc9e514be780098d20484cdeb28bd38`) para mantener la dependencia explícita; `origin/main` observado en `8decb7b263ffe2f66a1314ec02e8dd73c268dc04`. No se tocó el workspace activo, `cambios-dario`, ni otros worktrees.
- Fase D implementa vista administrativa autenticada del primer pago desde contrato y cargo inicial vigentes, solo antes de crear tenant y mientras haya saldo. Incluye conceptos, moneda, vencimiento, saldo, método oficial elegible y mensaje de conciliación; no crea cargos/contratos, no publica URL, no recibe ni confirma referencias y no activa empresa.
- El gateway de facturación tenant ahora entrega QR/datos de transferencia solo si el propietario tiene un cargo inicial o renovación con saldo pendiente elegible. Para tenant sin contrato, sin cargo, sin saldo o con todos los pagos conciliados, `paymentMethods` es `null`; la regla está cubierta antes y después de crear una renovación en emulador.
- La política persistente de aviso permite 3/7/15/30 días (por defecto 7), solo Platform Owner puede actualizarla. Usa revisión, idempotencia y auditoría. El portal tenant muestra el aviso en el momento configurado, pero QR/métodos solo si existe cargo elegible. No altera emisión de cargos, vencimiento, gracia, acceso ni cobros.
- `npm run test:billing-core`: 36 assertions PASS después de verificar el comportamiento del gateway con y sin cargo elegible. `npm run test:commercial-qr-storage`: 8 assertions PASS; el fixture crea un contrato/cargo ficticio elegible para probar entrega privada y confirma respuesta nula sin saldo. TypeScript y ESLint focal PASS. `npm run test:billing-ui-lifecycle` PASS completo en Auth/Firestore/Functions Emulator con `demo-pachax-platform`: vista de instrucciones, aviso Owner, transferencia ficticia pendiente, conciliación, activación asistida ficticia y retorno al portal tenant. No usa Production.
- `npm run test:platform` PASS 302/302. `npm run test:platform-security` se intentó por regresión y falló en la prueba pública de interés: el Functions Emulator no recibió `PUBLIC_COMMERCIAL_RATE_LIMIT_SECRET` y Firebase CLI no pudo leerlo. No se intentó obtener el secreto real; la creación de un override temporal local fue rechazada por la herramienta, así que el check queda explícitamente sin completar. La ruta/gateway de la suite es ajena a esta ampliación de Billing, y el PR no incorpora ningún secreto.
- El primer inicio local de navegador venció durante la verificación inicial del Platform Owner, antes de abrir Admin; no se atribuyó al producto. Tras redirigir caché/logs npm fuera del disco C: lleno, la ejecución limpia terminó satisfactoriamente con todos los pasos. Node local 24 mientras Actions está fijado a Node 22.
- `npm run build:emulator` PASS: 100 artefactos aislados, 0 sourcemaps y 0 referencias prohibidas. El build volvió a generar hashes estáticos; se restauró el manifiesto porque el contenido generado no corresponde a D. `git diff --check` PASS. Documentación añadida en `docs/commercial-enablement/INITIAL-PAYMENT-INSTRUCTIONS.md`. Falta commit, publicar un PR draft apilado sobre PR #38 y esperar CI. No se hizo merge ni despliegue; PR #36/#37/#38 continúan abiertos. No se modificaron QR reales, métodos activos, planes, Production ni IAM.

## Fase E — certificación comercial por plantilla (10/11/2026, PR en preparación)

- Rama aislada `codex/commercial-activation-certification-20261109`, worktree en G: desde PR #39 (`cea388ab7abb064e1739c83226060e69e490f868`); base remota `origin/main` sigue en `8decb7b263ffe2f66a1314ec02e8dd73c268dc04`. El PR #39 está Draft y sus checks `billing-core` y `qr-private-storage` pasaron. No se modificaron los worktrees D ni C.
- `commercialBilling.test.cjs` ahora ejecuta el mismo contrato de renovación por plantilla para Hamburger, Retail, Restaurante con salón y Nightclub, además de Distribución: importe/currency/tenant de cargo correctos, referencia pendiente sin extensión, conciliación autorizada, extensión de período y preservación de snapshot de capacidades en suscripción y tenant. Los cinco casos imprimieron PASS. La suite ejecutó sus 36 asserts y el script de Node terminó con código 0; Firebase Emulator CLI retornó error al apagar el emulador, por lo que el comando envolvente reportó código 1 pese al `Script exited successfully (code 0)`. No se declara wrapper PASS.
- Verificaciones locales con caché en G: TypeScript PASS; ESLint focal PASS; `test:platform` 302/302; `test:restaurant` 122/122; `test:distribution` 59/59; `test:nightclub` 114/114. La fase cubre la alta/renovación de cobros emulada, no certifica toda operación de POS por el resultado de billing. Las suites de backend operativo por plantilla siguen pendientes de repetición en esta fase.
- Se instrumentó `test-billing-manual-ui-lifecycle.mjs` para guardar nueve capturas del Admin/portal real en Auth/Firestore/Functions Emulator, siempre con watermark «ENTORNO EMULADO · DATOS FICTICIOS». El flujo navegó oferta, contrato, vista previa sin método aprobado, referencia pendiente, conciliación, alta asistida y portal; el script terminó en código 0. El wrapper de Emulator CLI volvió a devolver error inesperado durante teardown. Capturas en `docs/commercial-enablement/evidence/`; guía en `docs/commercial-enablement/ADMINISTRACION-GUIA-VISUAL.md` y matriz conservadora por plantilla en `docs/commercial-enablement/CERTIFICACION-ALTA-RENOVACION-PLANTILLAS.md`.
- El Centro «Preparar ventas» sigue siendo el PR #37 abierto separado; no está incluido en la base de esta rama ni aparece en la captura del dashboard. La guía lo identifica explícitamente y usa el menú real presente. La operación de venta real/global queda NO-GO hasta aprobación oficial de contacto, QR/banco/titular, precios/capacidades, términos y certificación operativa por plantilla/tenant QA.
- No se hicieron cambios de funciones productivas, Rules, App Check, precios oficiales, métodos de cobro reales, Auth, IAM, datos productivos ni despliegues. `test:platform-security` permanece con limitación preexistente de secret ausente, documentada en D; no se obtuvo ni inyectó un secreto. La guía contiene valores solo sintéticos y marcados como emulador.
