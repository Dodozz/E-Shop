# Decisiones

## 001 - Usar Next.js App Router

Next.js con App Router permite mezclar paginas publicas, panel admin y Route
Handlers en una sola base. Encaja con Vercel y facilita evolucionar el prototipo
a una aplicacion real.

## 002 - Usar Supabase y PostgreSQL

Supabase cubre base de datos, autenticacion y operaciones iniciales sin crear un
backend separado. PostgreSQL permite modelar pedidos y ventas con relaciones
claras.

## 003 - Separar Fase 1 de la app ejecutable

No se ejecuta `create-next-app` en Fase 1 para respetar el prompt: primero se
documenta arquitectura, modelo, rutas y decisiones. La instalacion tecnica queda
para Fase 2.

## 004 - Usar datos mock al inicio

Los productos mock permitiran construir landing, catalogo y detalle sin esperar
contenido final del cliente. Deben usar el mismo shape que el modelo real.

## 005 - Guardar precios en centavos

Los precios se guardaran como enteros `price_cents`, `shipping_cents` y
`total_cents` para evitar errores de redondeo.

## 006 - Estados internos en ingles y etiquetas en espanol

La base usara codigos estables como `new` y `preparing`; la UI mostrara
etiquetas en espanol como "Nuevo" y "En preparacion".

## 007 - No instalar skills externas en Fase 1

La skill instalada `find-skills` ya guio la seleccion. Las skills externas
recomendadas se documentan, pero no se instalan hasta que aporten valor directo
a una fase concreta.

## 008 - No adoptar shadcn por defecto

`shadcn/ui` queda como opcion para Fase 2. El MVP puede iniciar con componentes
propios para evitar dependencia visual prematura.

## 009 - Configurar Next.js manualmente en Fase 2

La base ejecutable se crea con archivos de configuracion propios en lugar de
usar `create-next-app`, porque el workspace ya contiene documentacion y
estructura de Fase 1 que no debe sobrescribirse.

## 010 - Usar Tailwind CSS v4

Se usa Tailwind v4 con `@tailwindcss/postcss` para alinear el prototipo con la
version actual del stack y mantener una configuracion corta.

## 011 - Mantener catalogo mock sin Supabase

Los productos y categorias viven en `lib/mock-data.ts` y se exponen mediante
`services/products.ts`. Esto permite construir landing y catalogo sin conectar
Supabase ni autenticacion todavia.

## 012 - Limitar navegacion de Fase 2

La navegacion publica muestra Inicio y Catalogo. Carrito, checkout y admin se
agregaran cuando sus flujos existan para evitar enlaces a pantallas incompletas.

## 013 - Persistir carrito y pedidos en localStorage durante Fase 3

Mientras Supabase no esta conectado, el carrito vive en `eshop.cart.v1` y los
pedidos con venta simulada viven en `eshop.orders.v1`. Esto permite validar el
flujo completo de compra sin backend.

## 014 - Crear ventas simuladas junto con cada pedido

El checkout genera un `OrderRecord` con `order` y `sale`. La venta queda con
`paymentStatus: simulated` para que Fase 4 pueda construir el dashboard admin
sin cambiar la forma general del flujo.

## 015 - Usar envio simulado por metodo de entrega

`store_pickup` no agrega costo de envio. `local_delivery` agrega un costo fijo
de 120 MXN mientras no exista una regla real del cliente.

## 016 - Usar login admin simulado en Fase 4

El panel admin usa una sesion local en `eshop.admin.session.v1` con credenciales
demo documentadas en la pantalla de login. Esto permite validar pantallas admin
sin conectar Supabase Auth todavia.

## 017 - Calcular metricas admin desde pedidos locales

Dashboard, pedidos y detalle leen `eshop.orders.v1`. El cambio de estado se
persiste en la misma coleccion local para mantener continuidad entre vistas.

## 018 - Mantener productos admin como vista de solo lectura

La vista `/admin/productos` muestra catalogo, stock y estado usando datos mock.
La edicion de productos queda para una fase futura con base de datos real.

## 019 - Usar Node test runner con tsx en Fase 5

Las pruebas unitarias corren con `tsx --test` para validar servicios y esquemas
TypeScript sin incorporar un framework de test mas pesado en esta etapa.

## 020 - Centralizar validacion en npm run check

`npm run check` ejecuta lint, typecheck, pruebas y build para tener una
comprobacion unica antes de avanzar de fase o compartir el prototipo.

## 021 - Mantener QA visual como checklist manual

Mientras no exista Playwright instalado, el QA de flujos y responsive se revisa
en navegador integrado y queda documentado en `docs/qa.md`. La automatizacion
E2E puede agregarse cuando el alcance sea mas estable.

## 022 - Evitar overflow global en admin mobile

El shell admin usa `min-w-0` en sus columnas principales para que las tablas
mantengan scroll interno sin forzar scroll horizontal en todo el documento.

## 023 - Agregar typecheck explicito en Fase 6

Aunque `next build` ejecuta verificacion TypeScript, se agrega `npm run
typecheck` para que la entrega tenga una validacion separada y clara.

## 024 - Preparar variables Supabase actuales

`.env.example` usa `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` y
`SUPABASE_SECRET_KEY` como nombres principales. Las claves anon/service-role
quedan comentadas solo como referencia para proyectos legacy.

## 025 - No publicar hasta reemplazar localStorage admin

La proteccion admin actual es suficiente para prototipo, pero no para
produccion. El despliegue queda bloqueado hasta conectar Supabase Auth,
`admin_profiles` y politicas RLS.
