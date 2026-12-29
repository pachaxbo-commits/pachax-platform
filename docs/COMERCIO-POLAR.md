# Comercio rápido · primera fase

La rama prepara una prueba de 14 días sin tarjeta y un producto mensual en USD. El alta asistida, los contratos manuales y las demás plantillas siguen separados. El pago es por el software PACHAX. No procesa ventas del mostrador.

## Configuración de sandbox

1. Utilizar un proyecto Firebase de pruebas separado de producción. Instalar dependencias en la raíz y en functions y ejecutar `npm run build:functions-core`. El SDK se fija en 1.0.2 para Node 22.
2. En platformPlans seleccionar un plan de plantilla retail publicado, precio aprobado, datos capabilitiesV1 válidos y sin technicalEntitlements adicionales. El límite actual del servidor es 200 productos activos y una sucursal. La impresión requiere printing.manual.
3. En Polar sandbox crear un producto mensual fijo en USD al mismo precio. Sin otra prueba en Polar. Configurar en el servidor RETAIL_POLAR_ENV=sandbox, RETAIL_TRIAL_PLAN_ID, POLAR_ORGANIZATION_ID y POLAR_RETAIL_PRODUCT_ID. Guardar POLAR_ACCESS_TOKEN y POLAR_WEBHOOK_SECRET en Secret Manager del proyecto de prueba. No usar credenciales de juegos o cursos en el navegador ni guardarlas en Git.
4. Habilitar correo y contraseña y autorizar el dominio de pruebas en Firebase Auth. Preparar tenantGateway, platformGateway, retailPayment y retailPolarWebhook en southamerica-west1. Registrar la URL HTTPS de retailPolarWebhook en Polar para customer.state_changed con API 2026-10. El token necesita acceso al producto, estados de clientes, creación de checkout y sesiones de cliente.
5. Solo en pruebas, configurar RETAIL_TRIAL_ENABLED=true en Functions y VITE_RETAIL_TRIAL_ENABLED=true al compilar la web. Configurar RETAIL_RETURN_URL con el enlace HTTPS a /platform del entorno de pruebas. En /register verificar correo, aceptación de la versión legal y creación de un comercio. El estado interno active queda limitado por billingAccessUntil. retailBilling.phase distingue prueba y pago. Reingresar tras la confirmación si el webhook llega después del navegador.
6. Probar el pago, la renovación, cancelación y expiración con dos cuentas. Un retorno del navegador no activa el plan. El servidor vuelve a consultar la suscripción. Una devolución sin revocación del acceso requiere revisión manual. No cambiar el producto o el plan asociado con cuentas en curso sin una migración.

La habilitación real requiere un entorno independiente, credenciales propias, RETAIL_POLAR_ENV=production y RETAIL_LIVE_PAYMENTS=enabled. Mantener cerrado hasta verificar la venta en sandbox, las condiciones comerciales, la identidad del proveedor, el canal de soporte y la política de devolución.

## Personalización

Desde Clientes iniciar soporte para el comercio, elevar a edición con motivo y guardar los textos. El encabezado, aviso interno y mensaje del ticket pertenecen a la empresa seleccionada. Vaciar restaura los valores de plantilla. La siguiente apertura carga la configuración. Un cambio de lógica o un módulo exclusivo requiere su propia autorización en el servidor.

## Pendientes

Validación integral con Auth y Firestore, protección de registro contra altas masivas, conciliación de reembolsos y fallos de entrega, panel administrativo de suscripciones Polar, licencias únicas, ampliación del modelo de sucursales y cupos, adaptación visual completa, variantes, calibración e impresión USB física y modo local para PC. Las páginas legales son borradores para revisión.
