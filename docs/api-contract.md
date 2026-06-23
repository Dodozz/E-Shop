# Contratos De API Y Rutas

## Rutas publicas

| Ruta | Proposito |
| --- | --- |
| `/` | Landing page con productos destacados y entrada al catalogo |
| `/catalogo` | Catalogo con filtros por categoria |
| `/producto/[slug]` | Detalle de producto |
| `/carrito` | Resumen editable del carrito |
| `/checkout` | Checkout simulado |
| `/checkout/confirmacion/[orderNumber]` | Confirmacion de pedido |

## Rutas admin

| Ruta | Proposito |
| --- | --- |
| `/admin/login` | Inicio de sesion administrador |
| `/admin/dashboard` | Metricas basicas de ventas |
| `/admin/pedidos` | Lista de pedidos |
| `/admin/pedidos/[id]` | Detalle de pedido |
| `/admin/productos` | Vista base para futura gestion de productos |

## Endpoints futuros

Los endpoints se implementaran cuando exista la app Next.js. Los contratos
pueden vivir como Route Handlers en `app/api`.

### `GET /api/products`

Consulta productos disponibles.

Query params:

- `category`: slug de categoria, opcional.
- `featured`: `true` para productos destacados, opcional.

Respuesta:

```json
{
  "products": []
}
```

### `GET /api/products/[slug]`

Consulta el detalle de un producto por slug.

Respuesta exitosa:

```json
{
  "product": {}
}
```

### `POST /api/orders`

Crea un pedido desde checkout simulado.

Payload minimo:

```json
{
  "customer": {
    "name": "Cliente",
    "email": "cliente@example.com",
    "phone": "5550000000",
    "address": "Direccion"
  },
  "deliveryMethod": "local_delivery",
  "deliveryAddress": "Direccion",
  "paymentMethod": "simulated_card",
  "items": [
    {
      "productId": "uuid",
      "quantity": 1
    }
  ],
  "notes": ""
}
```

Respuesta exitosa:

```json
{
  "orderNumber": "ESH-000001",
  "status": "new",
  "totalCents": 0
}
```

### `GET /api/admin/orders`

Lista pedidos para administrador autenticado.

Query params:

- `status`: codigo de estado, opcional.
- `page`: pagina, opcional.

Respuesta:

```json
{
  "orders": [],
  "total": 0
}
```

### `GET /api/admin/orders/[id]`

Consulta detalle de pedido, cliente e items.

Respuesta:

```json
{
  "order": {},
  "customer": {},
  "items": []
}
```

### `PATCH /api/admin/orders/[id]/status`

Actualiza el estado de un pedido.

Payload:

```json
{
  "status": "preparing"
}
```

Respuesta:

```json
{
  "orderId": "uuid",
  "status": "preparing"
}
```

### `GET /api/admin/sales/summary`

Consulta metricas basicas de ventas.

Respuesta:

```json
{
  "totalSalesCents": 0,
  "ordersCount": 0,
  "productsSold": 0,
  "recentOrders": []
}
```

## Validacion

- Zod validara payloads de checkout y admin.
- React Hook Form manejara formularios en cliente.
- Los errores de validacion deben regresar mensajes legibles, no errores
  internos.
- Las rutas admin deben rechazar usuarios sin sesion o sin perfil admin.
