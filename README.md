# E-Shop MVP

Prototipo funcional de e-commerce para un cliente externo. El proyecto esta
preparado como MVP local y documentado para recibir datos reales, integrarse con
Supabase y desplegarse en Vercel cuando se aprueben los pendientes de
produccion.

## Estado actual

- Fase actual: Fase 6 - Preparacion para produccion y entrega profesional.
- La aplicacion Next.js ya esta configurada y compila en produccion.
- Hay landing, catalogo, detalle de producto, carrito, checkout simulado y
  confirmacion de pedido.
- Hay login admin simulado, dashboard, lista de pedidos, detalle de pedido,
  cambio de estado y vista base de productos.
- Hay pruebas unitarias ligeras para servicios, validaciones y autenticacion
  demo.
- Hay documentacion de production readiness, handoff al cliente y checklist de
  assets.
- No hay integracion con Supabase implementada.
- Carrito, pedidos y ventas simuladas usan `localStorage`.

## Stack objetivo

- Next.js con App Router
- TypeScript estricto
- Tailwind CSS
- Supabase y PostgreSQL
- Supabase Auth para administrador
- Zod para validaciones
- React Hook Form para formularios
- Lucide Icons para iconografia
- Vercel como destino futuro de deployment

## Instalacion

Instalar dependencias y ejecutar el servidor local:

```bash
npm install
npm run dev
```

La app estara disponible en `http://localhost:3000`.

## Validacion

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run check
```

`npm run check` ejecuta lint, typecheck, pruebas y build en una sola pasada.

## Acceso admin demo

- URL: `http://localhost:3000/admin/login`
- Correo: `admin@eshop.local`
- Contrasena: `demo1234`

## Variables de entorno

Crear un archivo `.env.local` a partir de `.env.example` cuando inicie la
integracion real con Supabase. No se deben guardar secretos reales en el
repositorio.

## Documentacion

- `PROJECT_CONTEXT.md`: contexto operativo del proyecto.
- `docs/architecture.md`: arquitectura tecnica.
- `docs/requirements.md`: alcance y criterios del MVP.
- `docs/data-model.md`: modelo relacional propuesto.
- `docs/api-contract.md`: rutas y contratos futuros.
- `docs/design-system.md`: direccion visual y sistema de diseno.
- `docs/decisions.md`: decisiones tecnicas tomadas.
- `docs/qa.md`: checklist de calidad de Fase 5.
- `docs/production-readiness.md`: auditoria y checklist para produccion.
- `docs/client-handoff.md`: guia de entrega para cliente.
- `docs/client-assets-checklist.md`: datos y assets requeridos al cliente.
- `docs/setup.md`: guia de preparacion local.
- `docs/roadmap.md`: orden de implementacion.

## Orden de trabajo

1. Fase 1 - Planeacion y documentacion.
2. Fase 2 - Base visual y catalogo mock.
3. Fase 3 - Flujo e-commerce funcional.
4. Fase 4 - Administracion y ventas.
5. Fase 5 - Calidad, responsive, accesibilidad y limpieza.
6. Fase 6 - Preparacion para produccion y entrega profesional.

## Referencia visual

La referencia inicial es `laoleaf.com`, solo como inspiracion de limpieza,
jerarquia y sensacion de marca. No se copiara su diseno, identidad, textos,
codigo ni imagenes.
