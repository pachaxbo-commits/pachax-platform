# Comercio rápido · primera fase

La rama prepara una prueba de 14 días sin tarjeta y un producto mensual en USD. El alta asistida, los contratos manuales y las demás plantillas siguen separados. El pago es por el software PACHAX. No procesa ventas del mostrador.

## Configuración de sandbox

1. Utilizar un proyecto Firebase de pruebas separado de producción. Instalar dependencias en la raíz y en functions y ejecutar `npm run build:functions-core`. El SDK se fija en 1.0.2 para Node 22.
2. En platformPlans seleccionar un plan de plantilla retail publicado, precio aprobado, datos capabilitiesV1 válidos y sin technicalEntitlements adicionales. El límite actual del servidor es 200 productos activos y una sucursal. La impresión requiere printing.manual.
3. En Polar sandbox crear un producto mensual fijo en USD. Para un plan en Bs, definir POLAR_RETAIL_APPROVED_BOB con el valor del plan y POLAR_RETAIL_USD_MINOR con el importe aprobado en centavos de dólar. Si el monto local cambia, la equivalencia queda invalidada. El precio del producto en Polar debe coincidir con esos centavos. Sin otra prueba en Polar. Configurar en el servidor RETAIL_POLAR_ENV=sandbox, RETAIL_TRIAL_PLAN_ID, POLAR_ORGANIZATION_ID y POLAR_RETAIL_PRODUCT_ID. Guardar POLAR_ACCESS_TOKEN y POLAR_WEBHOOK_SECRET en Secret Manager del proyecto de prueba. No usar credenciales de juegos o cursos en el navegador ni guardarlas en Git.
4. Habilitar correo y contraseña y autorizar el dominio de pruebas en Firebase Auth. Preparar tenantGateway, platformGateway, retailPayment y retailPolarWebhook en southamerica-west1. Registrar la URL HTTPS de retailPolarWebhook en Polar para customer.state_changed con API 2026-10. El token necesita acceso al producto, estados de clientes, creación de checkout y sesiones de cliente.
5. Solo en pruebas, configurar RETAIL_TRIAL_ENABLED=true en Functions y VITE_RETAIL_TRIAL_ENABLED=true al compilar la web. Configurar RETAIL_RETURN_URL con el enlace HTTPS a /platform del entorno de pruebas. En /register verificar correo, aceptación de la versión legal y creación de un comercio. El estado interno active queda limitado por billingAccessUntil. retailBilling.phase distingue prueba y pago. Reingresar tras la confirmación si el webhook llega después del navegador.
6. Probar el pago, la renovación, cancelación y expiración con dos cuentas. Un retorno del navegador no activa el plan. El servidor vuelve a consultar la suscripción. Una devolución sin revocación del acceso requiere revisión manual. No cambiar el producto o el plan asociado con cuentas en curso sin una migración.

La habilitación real requiere un entorno independiente, credenciales propias, RETAIL_POLAR_ENV=production y RETAIL_LIVE_PAYMENTS=enabled. Mantener cerrado hasta verificar la venta en sandbox, las condiciones comerciales, la identidad del proveedor, el canal de soporte y la política de devolución.

## Personalización

Desde Clientes iniciar soporte para el comercio, elevar a edición con motivo y guardar los textos. El encabezado, aviso interno y mensaje del ticket pertenecen a la empresa seleccionada. Vaciar restaura los valores de plantilla. La siguiente apertura carga la configuración. Un cambio de lógica o un módulo exclusivo requiere su propia autorización en el servidor.

## Pendientes

Validación integral con Auth y Firestore, protección de registro contra altas masivas, conciliación de reembolsos y fallos de entrega, panel administrativo de suscripciones Polar, licencias únicas, ampliación del modelo de sucursales y cupos, adaptación visual completa, variantes, calibración e impresión USB física y modo local para PC. Las páginas legales son borradores para revisión.


## Segunda fase · tickets y tarifas

En Configuración del comercio, cambiar el logo de empresa, editar el encabezado y el pie y revisar la muestra de 58 o 80 mm. Ajustar ancho, intensidad e inversión antes de guardar. El ancho de impresión real corresponde al perfil de la impresora. El formato de prueba del navegador usa datos ficticios y no crea ventas. La versión monocroma se genera en el dispositivo. Un fallo de carga conserva el texto.

Los borradores iniciales de Comercio y Restaurante Rápido quedan en Bs 220, 390 y 690 al mes. Los dos niveles superiores quedan propuestos. La anualidad equivale a doce mensualidades. El mínimo de Bs 220 se aplica a la publicación de planes rápidos de pago en BOB. Los planes existentes en Firestore requieren revisión desde Administración antes de publicar. Los contratos anteriores y las tarifas de otras plantillas no se migran.

Siguiente etapa: probar el logo en papel térmico, comparar el resultado con la muestra y completar calibración de etiquetas. Conservar los límites de 60, 120 y 200 productos de Comercio. Después, completar variantes y descuentos, validar aislamiento y probar Polar en sandbox.

## Tercera fase · catálogo, caja y etiquetas

- En Productos, cada variante conserva un registro independiente con talla, color, SKU y existencias. Los SKU vacíos del formulario reciben diez dígitos. La unicidad se comprueba dentro de la sucursal. Cada registro activo consume un cupo.
- Un combinado reúne hasta 12 componentes simples de la misma sucursal. Las cantidades son unidades o gramos. El inventario físico se ajusta en los componentes. Si se archiva uno, el combinado queda sin disponibilidad hasta editarlo o reactivar el componente.
- El propietario establece el descuento máximo en Usuarios por persona y sucursal. El valor inicial para empleados es cero. En Caja se puede descontar por importe, porcentaje o precio final. El registro QR requiere confirmación manual. No verifica movimientos bancarios.
- El propietario puede seleccionar productos, una categoría o todo el catálogo para fijar precios o ajustar por monto o porcentaje. Solo puede deshacer el último lote si los precios siguen vigentes. Los tickets previos mantienen sus importes.
- El formato de etiqueta se guarda con cada producto. Los desplazamientos horizontal y vertical quedan en el navegador por empresa, sucursal, usuario y formato. La impresión de etiquetas usa el diálogo del navegador.
- Validación local con transacciones simuladas y Chromium a 390 px con datos ficticios. Pendiente la prueba completa en Firebase, la impresión en hardware y la comparación visual final. No se habilitó producción.
