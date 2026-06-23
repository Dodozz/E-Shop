# Production Readiness

## Objetivo

Preparar el prototipo para recibir datos reales del cliente y quedar listo para
despliegue. Esta fase no agrega funciones fuera del MVP ni publica la app.

## Estado general

La app es un prototipo funcional local. La experiencia publica, checkout
simulado y panel admin ya se pueden revisar de punta a punta. Para publicar en
produccion todavia falta reemplazar datos mock, persistencia local y login demo
por Supabase, PostgreSQL, Supabase Auth y variables reales.

## Funcionalidades terminadas

- Landing page responsive.
- Catalogo con filtro por categoria.
- Pagina de detalle de producto.
- Carrito con alta, baja y cambio de cantidades.
- Checkout simulado con validacion de formulario.
- Confirmacion de pedido.
- Registro local de pedido y venta simulada.
- Login admin demo.
- Dashboard admin con metricas desde pedidos locales.
- Lista de pedidos.
- Detalle de pedido.
- Cambio de estado de pedido.
- Vista admin de productos en modo lectura.
- Componentes reutilizables de UI, layout, productos, carrito, checkout y admin.
- Documentacion base de arquitectura, modelo de datos, contratos, setup, QA y
  decisiones.
- Scripts de calidad: lint, typecheck, tests y build.

## Funcionalidades pendientes antes de produccion

- Conectar Supabase como fuente real de datos.
- Crear tablas, relaciones, constraints, indices y enums en PostgreSQL.
- Migrar `lib/mock-data.ts` a datos reales en Supabase.
- Reemplazar imagenes externas de Unsplash por assets autorizados del cliente.
- Reemplazar pedidos y ventas en `localStorage` por escritura real en base de
  datos.
- Reemplazar sesion admin en `localStorage` por Supabase Auth.
- Proteger rutas admin en servidor o middleware, no solo en cliente.
- Crear politicas RLS para tablas expuestas.
- Definir permisos exactos de administrador en `admin_profiles`.
- Cargar variables reales en `.env.local` y Vercel.
- Confirmar dominio, nombre final de tienda, copy legal y datos de contacto.
- Validar la experiencia en Preview de Vercel antes de publicar produccion.

## Datos mock y placeholders detectados

| Area | Ubicacion | Estado |
| --- | --- | --- |
| Productos y categorias | `lib/mock-data.ts` | Mock completo |
| Imagen hero | `app/(store)/page.tsx` | URL de Unsplash |
| Imagenes de productos | `lib/mock-data.ts` | URLs de Unsplash |
| Copy de marca | Landing, catalogo y docs | Generico para prototipo |
| Carrito | `components/cart/cart-provider.tsx` | `localStorage` |
| Pedidos y ventas | `services/orders.ts` | `localStorage` |
| Login admin | `services/admin-auth.ts` | Credenciales demo |
| Sesion admin | `services/admin-auth.ts` | `localStorage` |
| Checkout | `components/checkout/checkout-form.tsx` | Pago simulado |
| Productos admin | `components/admin/admin-products-overview.tsx` | Solo lectura |
| Variables | `.env.example` | Placeholders sin secretos reales |

## Configuraciones temporales

- `images.unsplash.com` esta permitido en `next.config.ts` solo para el
  prototipo visual.
- `NEXT_PUBLIC_SITE_URL` usa `http://localhost:3000` en `.env.example`.
- `NEXT_PUBLIC_STORE_NAME` usa `E-Shop MVP`.
- `ADMIN_EMAIL_ALLOWED` es placeholder para una primera allow-list.
- El checkout no procesa pagos reales.
- El costo de envio local esta fijo en 120 MXN.
- El numero de pedido se genera en cliente y debe moverse a servidor/base de
  datos para produccion.

## Variables de entorno necesarias

Estas variables deben configurarse localmente en `.env.local` y en Vercel antes
de un despliegue real:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_STORE_NAME=
ADMIN_EMAIL_ALLOWED=
```

Notas:

- Las variables `NEXT_PUBLIC_*` quedan disponibles en el cliente; no deben
  contener secretos.
- `SUPABASE_SECRET_KEY` debe usarse solo en servidor.
- Proyectos Supabase legacy pueden exponer `NEXT_PUBLIC_SUPABASE_ANON_KEY` y
  `SUPABASE_SERVICE_ROLE_KEY`; para proyectos nuevos se recomienda usar
  publishable/secret keys.
- No guardar `.env.local` ni secretos reales en el repositorio.

## Pasos para Supabase

1. Crear un proyecto Supabase.
2. Obtener `Project URL`, publishable key y secret key desde el dashboard.
3. Crear enums: `order_status` y `payment_status`.
4. Crear tablas: `categories`, `products`, `customers`, `orders`,
   `order_items`, `sales` y `admin_profiles`.
5. Crear relaciones, constraints de unicidad y checks de precios/cantidades.
6. Habilitar RLS en todas las tablas expuestas del schema `public`.
7. Crear politicas RLS:
   - Lectura publica solo para categorias y productos disponibles.
   - Insercion de pedidos desde checkout mediante ruta server-side controlada.
   - Lectura/actualizacion de pedidos solo para admins autenticados.
   - Acceso a ventas solo para admins.
8. Crear usuario administrador en Supabase Auth.
9. Crear registro correspondiente en `admin_profiles`.
10. Cargar categorias, productos e imagenes reales.
11. Probar lectura publica del catalogo.
12. Probar creacion de pedido real.
13. Probar acceso admin y cambio de estado con usuario autorizado.

## Pasos para Vercel

1. Subir el proyecto a un repositorio Git.
2. Crear proyecto en Vercel desde ese repositorio.
3. Confirmar framework Next.js y comandos por defecto:
   - Install: `npm install`
   - Build: `npm run build`
4. Configurar variables de entorno en Development, Preview y Production.
5. Marcar `SUPABASE_SECRET_KEY` como variable sensible en Preview/Production.
6. Crear un Preview Deployment.
7. Ejecutar QA contra la URL preview:
   - Catalogo.
   - Producto.
   - Carrito.
   - Checkout.
   - Login admin.
   - Pedidos admin.
8. Configurar dominio final.
9. Revisar `NEXT_PUBLIC_SITE_URL` con el dominio real.
10. Publicar Production Deployment solo cuando el checklist este completo.

## Revision de seguridad basica

| Tema | Resultado | Accion antes de publicar |
| --- | --- | --- |
| Variables de entorno | `.env.example` no contiene secretos reales | Cargar secretos reales solo en `.env.local` y Vercel |
| Permisos admin | Actualmente login demo hardcodeado | Reemplazar por Supabase Auth + `admin_profiles` |
| Proteccion admin | Redirige al login sin sesion local, validado en navegador | Agregar proteccion server-side/middleware |
| Validacion checkout | Zod + React Hook Form implementados | Revalidar tambien en servidor al crear pedido |
| Validacion admin login | Zod implementado para formato | Reemplazar validacion demo por Auth real |
| Errores visibles | Mensajes legibles en formularios | Mantener mensajes sin detalles internos |
| Persistencia | `localStorage` para carrito/pedidos/sesion | Migrar pedidos/sesion a base de datos/Auth |
| RLS | No aplica aun porque Supabase no esta conectado | Habilitar RLS y politicas antes de exponer API |
| Assets | Imagenes externas de prototipo | Usar imagenes con derechos del cliente |

## Riesgos antes de publicar

- Un usuario podria simular sesion admin si la proteccion sigue en
  `localStorage`.
- Los pedidos se perderian o quedarian aislados por navegador si siguen en
  `localStorage`.
- El catalogo no reflejaria inventario, precios ni disponibilidad reales.
- Las imagenes de Unsplash pueden no representar el producto real ni derechos de
  marca del cliente.
- Sin RLS, tablas expuestas podrian filtrar o permitir cambios no autorizados.
- Sin validacion server-side, payloads manipulados podrian generar pedidos
  invalidos.
- Sin dominio y variables reales, links absolutos y metadata pueden quedar con
  valores de desarrollo.

## Checklist de despliegue

- [ ] Cliente entrega assets y datos completos.
- [ ] `.env.local` creado con variables reales.
- [ ] Proyecto Supabase creado.
- [ ] Tablas y enums creados.
- [ ] RLS habilitado en tablas expuestas.
- [ ] Politicas RLS revisadas.
- [ ] Usuario admin real creado.
- [ ] `admin_profiles` configurado.
- [ ] Catalogo real cargado.
- [ ] Imagenes reales cargadas o enlazadas desde origen autorizado.
- [ ] Checkout escribe pedidos reales.
- [ ] Admin lee pedidos reales.
- [ ] Cambio de estado persiste en Supabase.
- [ ] `localStorage` queda solo para carrito o se reemplaza si se decide.
- [ ] Variables configuradas en Vercel Preview y Production.
- [ ] `npm run check` pasa sin errores.
- [ ] QA manual completado en Preview.
- [ ] Dominio final configurado.
- [ ] No quedan credenciales demo visibles en produccion.
- [ ] No quedan textos de "mock", "demo" o "simulado" en la UI publica final.

## Comandos de validacion

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run check
```

## Referencias oficiales consultadas

- Supabase Next.js quickstart: https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase securing your API: https://supabase.com/docs/guides/api/securing-your-api
- Vercel Environment Variables: https://vercel.com/docs/environment-variables
- Vercel Next.js: https://vercel.com/docs/frameworks/full-stack/nextjs
- Vercel Sensitive Environment Variables: https://vercel.com/docs/environment-variables/sensitive-environment-variables
