# Project Context

## Objetivo

Construir un prototipo profesional y vendible de tienda e-commerce que pueda
evolucionar a produccion sin rehacer su arquitectura principal.

## Roles

- Responsable tecnico: el desarrollador del proyecto.
- Phanie: enlace de comunicacion con el cliente.
- Cliente externo: fuente de aprobaciones de negocio, contenido, productos,
  identidad visual y prioridades comerciales.

Phanie puede transmitir requisitos, dudas e informacion, pero no define
arquitectura, presupuesto, tiempos ni alcance tecnico.

## Alcance del MVP

Incluye:

- Landing page.
- Catalogo de productos.
- Filtros por categoria.
- Pagina de detalle de producto.
- Carrito de compras.
- Checkout simulado.
- Registro de pedidos.
- Confirmacion de compra.
- Login de administrador.
- Panel administrativo.
- Gestion de estados de pedido.
- Dashboard basico de ventas.
- Base de datos estructurada.
- Diseno responsive.

No incluye en esta version:

- Pago real con tarjeta.
- Facturacion.
- Cupones.
- Inventario avanzado.
- Multiusuario.
- Automatizaciones complejas.
- Integraciones con paqueterias.
- App movil.
- Chatbot.
- Programa de puntos.
- Marketplace multivendedor.

## Stack acordado

Se usara Next.js, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Supabase Auth,
Zod, React Hook Form, Lucide Icons y Vercel para deployment futuro.

## Reglas de trabajo

- Mantener TypeScript estricto.
- Separar componentes, logica, tipos, validaciones y servicios.
- No guardar secretos en codigo.
- Usar datos mock mientras no exista informacion real del cliente.
- Validar toda interaccion critica.
- Documentar decisiones de arquitectura.
- Construir por fases y no adelantar funcionalidades fuera de fase.

## Skills recomendadas

La skill local instalada es `find-skills`. Para fases futuras se recomiendan
estas skills externas como apoyo, sin instalarlas todavia:

- `vercel-labs/next-skills@next-best-practices`
- `vercel-labs/agent-skills@vercel-react-best-practices`
- `supabase/agent-skills@supabase`
- `supabase/agent-skills@supabase-postgres-best-practices`
- `anthropics/skills@frontend-design`
- `vercel-labs/agent-skills@web-design-guidelines`
- `microsoft/playwright-cli@playwright-cli` para pruebas E2E posteriores
- `shadcn/ui@shadcn` solo si se decide adoptar shadcn en Fase 2

## Estado de Fase 6

La app Next.js esta configurada con Tailwind CSS v4, layout publico, landing,
navegacion, sistema visual base, catalogo, producto individual, carrito,
checkout simulado, confirmacion de pedido y panel administrativo.

El panel administrativo incluye login simulado, dashboard de ventas, lista de
pedidos, detalle de pedido, cambio de estado y vista base de productos.

La fase de calidad agrega pruebas unitarias ligeras, validacion de lint/build,
atributos basicos de accesibilidad en navegacion y enlaces criticos, y checklist
manual para revisar responsive y flujos principales.

La fase de preparacion para produccion agrega auditoria de datos temporales,
documentacion de production readiness, handoff al cliente, checklist de assets y
validacion explicita de typecheck.

Supabase y autenticacion real aun no estan conectados. El carrito, los pedidos,
las ventas y la sesion admin usan `localStorage` como persistencia temporal.
