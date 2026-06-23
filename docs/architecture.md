# Arquitectura

## Resumen

El proyecto sera una aplicacion Next.js con App Router. La tienda publica,
checkout simulado y panel administrativo conviviran en el mismo frontend, con
servicios separados para productos, carrito, pedidos, ventas y autenticacion.

Supabase sera la fuente de datos y autenticacion. PostgreSQL almacenara el
catalogo, clientes, pedidos, productos comprados y ventas. Supabase Auth se
usara para el acceso administrador.

## Capas

- `app/`: rutas, layouts y paginas.
- `components/`: componentes presentacionales y de flujo.
- `lib/`: clientes Supabase, validaciones y utilidades compartidas.
- `services/`: operaciones de dominio y acceso a datos.
- `types/`: tipos compartidos de producto, pedido, cliente y ventas.
- `hooks/`: estado de UI y flujos del cliente, como carrito.
- `docs/`: decisiones, requisitos y contratos.
- `tests/`: pruebas unitarias y E2E futuras.

## Flujo publico

1. El cliente entra a la landing.
2. Explora catalogo y filtra por categoria.
3. Abre el detalle de un producto.
4. Agrega productos al carrito.
5. Modifica cantidades o elimina productos.
6. Completa checkout simulado con datos de cliente y entrega.
7. Se crea un pedido y una venta asociada.
8. Se muestra confirmacion con numero de pedido.

## Flujo administrador

1. El administrador inicia sesion con Supabase Auth.
2. El dashboard muestra ventas, pedidos recientes y productos vendidos.
3. La lista de pedidos permite consultar estado y total.
4. El detalle muestra cliente, productos, pago, entrega y notas.
5. El administrador cambia el estado del pedido.

## Autenticacion

El area publica no requiere sesion. El area `/admin` requiere sesion de
Supabase Auth y perfil administrador en `admin_profiles`.

Para el prototipo inicial se admite una allow-list por correo con
`ADMIN_EMAIL_ALLOWED`, pero la autorizacion persistente debe vivir en base de
datos.

## Datos mock

Mientras no exista contenido real del cliente, se usaran productos y categorias
mock en archivos de datos o servicios locales. Esos datos deben tener la misma
forma que el modelo real para reducir retrabajo al conectar Supabase.

## Persistencia simulada

Durante Fase 3, el carrito y los pedidos se guardan en `localStorage` para
validar el flujo completo sin backend. Esta persistencia es temporal y debe ser
reemplazada por Supabase en la fase de integracion de datos.

Durante Fase 4, el panel admin lee esa misma persistencia local para dashboard,
lista de pedidos, detalle y cambio de estado. La sesion admin tambien es local y
temporal.

## Manejo de errores

Las interacciones criticas deben responder con estados visibles para el usuario:

- Campos invalidos.
- Carrito vacio.
- Producto no encontrado.
- Error al crear pedido.
- Sesion admin expirada.
- Error al actualizar estado.

## Deployment futuro

Vercel sera el destino esperado. Las variables sensibles se configuraran en el
panel de Vercel y nunca se guardaran en el repositorio.
