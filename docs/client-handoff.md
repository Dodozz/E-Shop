# Client Handoff

## Objetivo

Explicar como revisar el prototipo, usar el panel admin y entender que incluye
la entrega actual. Este documento debe actualizarse cuando Supabase y
autenticacion real esten conectados.

## Acceso al panel admin

URL local:

```txt
http://localhost:3000/admin/login
```

Credenciales de prototipo:

```txt
Correo: admin@eshop.local
Contrasena: demo1234
```

Importante: estas credenciales son solo para demostracion. Antes de publicar,
deben reemplazarse por usuarios reales en Supabase Auth.

## Como usar el panel admin

1. Abrir `/admin/login`.
2. Iniciar sesion con las credenciales demo.
3. Revisar `/admin/dashboard` para ver ventas totales, numero de pedidos y
   productos vendidos.
4. Entrar a `/admin/pedidos` para revisar todos los pedidos.
5. Entrar a `/admin/productos` para revisar el catalogo cargado en el prototipo.

## Como revisar pedidos

1. Abrir `/admin/pedidos`.
2. Buscar el numero de pedido.
3. Dar clic en el numero de pedido.
4. Revisar:
   - Datos del cliente.
   - Productos comprados.
   - Metodo de entrega.
   - Direccion o referencia.
   - Metodo de pago.
   - Notas del cliente.
   - Total.
   - Estado actual.

## Como cambiar estados

1. Abrir el detalle del pedido.
2. Usar el selector "Estado del pedido".
3. Elegir uno de estos estados:
   - Nuevo.
   - En preparacion.
   - Enviado.
   - Entregado.
   - Cancelado.
4. El cambio se refleja en la lista y dashboard.

Nota: en el prototipo, el cambio se guarda en el navegador con `localStorage`.
En produccion debe guardarse en Supabase.

## Que hacer si hay un pedido nuevo

1. Revisar el pedido en `/admin/pedidos`.
2. Confirmar productos, cantidad, total y datos de entrega.
3. Contactar al cliente si falta informacion.
4. Cambiar estado a "En preparacion" cuando se empiece a atender.
5. Cambiar estado a "Enviado" cuando el pedido salga.
6. Cambiar estado a "Entregado" cuando se confirme entrega.
7. Usar "Cancelado" solo si el pedido no debe procesarse.

## Como agregar o editar productos

Estado actual:

- La entrega actual muestra productos en modo lectura.
- La edicion visual de productos desde el admin no esta implementada todavia.
- Los productos del prototipo viven en `lib/mock-data.ts`.

Procedimiento antes de conectar Supabase:

1. El cliente entrega los datos del producto al responsable tecnico.
2. El responsable tecnico actualiza el catalogo mock.
3. Se valida catalogo, detalle, carrito y checkout.

Procedimiento previsto con Supabase:

1. Crear o editar categoria en `categories`.
2. Crear o editar producto en `products`.
3. Agregar nombre, slug, descripcion, precio, imagenes, stock y disponibilidad.
4. Confirmar que el producto aparece en catalogo y detalle.
5. Confirmar que se puede agregar al carrito.

Si el cliente necesita edicion de productos directamente desde la UI admin, esa
es una fase adicional sobre el MVP actual.

## Que incluye la entrega

- Aplicacion Next.js funcional local.
- Landing page.
- Catalogo.
- Detalle de producto.
- Carrito.
- Checkout simulado.
- Confirmacion de pedido.
- Panel admin demo.
- Dashboard de ventas local.
- Lista y detalle de pedidos local.
- Cambio de estado local.
- Vista de productos.
- Documentacion tecnica y de entrega.
- Checklist de assets del cliente.
- Scripts de validacion.

## Que queda fuera de soporte en esta entrega

- Deployment real.
- Dominio en produccion.
- Pago real con tarjeta.
- Facturacion.
- Cupones.
- Inventario avanzado.
- Multiusuario.
- Automatizaciones.
- Integracion con paqueterias.
- Correos transaccionales.
- App movil.
- Chatbot.
- Programa de puntos.
- Marketplace multivendedor.
- Carga masiva de productos.
- Edicion de productos desde UI admin.
- Soporte a datos reales hasta conectar Supabase.

## Recomendacion para revision del cliente

El cliente debe revisar primero:

- Si la estructura de catalogo coincide con su negocio.
- Si los estados de pedido son suficientes.
- Si los campos del checkout son adecuados.
- Si el panel admin muestra la informacion operativa necesaria.
- Si el estilo visual esta cerca de la marca deseada.

No debe aprobarse produccion hasta reemplazar datos mock, login demo y
persistencia local.
