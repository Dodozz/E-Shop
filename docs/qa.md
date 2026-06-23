# QA Fase 5

## Objetivo

Validar que el prototipo local cubre los flujos principales del cliente y del
administrador antes de avanzar a integracion con Supabase.

## Comandos

```bash
npm run lint
npm run test
npm run build
npm run check
```

Resultado actual de Fase 5:

- `npm run check` termina sin errores.
- 10 pruebas unitarias pasan.
- El build de Next.js genera 17 paginas sin errores.
- El navegador no reporta errores de consola durante el flujo revisado.
- La ruta `/admin/dashboard` redirige a `/admin/login` cuando no hay sesion demo
  local.
- Mobile a 390 px no presenta scroll horizontal global en catalogo, producto,
  dashboard admin, pedidos admin ni productos admin.

## Flujo cliente

- Abrir `/` y confirmar que la landing carga sin errores.
- Abrir `/catalogo` y revisar que los filtros por categoria funcionen.
- Abrir una pagina `/producto/[slug]`.
- Agregar producto al carrito.
- Abrir `/carrito` y modificar cantidades.
- Completar `/checkout` con datos validos.
- Confirmar que se muestra `/checkout/confirmacion/[orderNumber]`.

## Flujo administrador

- Abrir `/admin/login`.
- Iniciar sesion con `admin@eshop.local` y `demo1234`.
- Confirmar que `/admin/dashboard` muestra metricas basadas en pedidos locales.
- Abrir `/admin/pedidos`.
- Revisar detalle de un pedido en `/admin/pedidos/[id]`.
- Cambiar estado del pedido y confirmar persistencia local.
- Abrir `/admin/productos` y revisar la vista de catalogo admin.

## Responsive

- Revisar mobile estrecho alrededor de 390 px.
- Revisar tablet alrededor de 768 px.
- Revisar desktop alrededor de 1440 px.
- Confirmar que no haya scroll horizontal inesperado.
- Confirmar que botones y formularios mantengan tamanos tactiles razonables.

## Accesibilidad basica

- Confirmar que las rutas principales tengan jerarquia de headings clara.
- Confirmar que botones, enlaces de producto y enlace de carrito tengan nombre
  accesible.
- Confirmar que la navegacion admin marque la ruta activa con `aria-current`.
- Confirmar que mensajes de error de formulario sean visibles y especificos.

## Pendientes para QA futuro

- Agregar Playwright para E2E cuando el flujo deje de depender solo de datos
  mock.
- Agregar pruebas de componentes cuando el sistema visual se estabilice.
- Agregar revision automatizada de accesibilidad cuando haya presupuesto para
  tooling adicional.
