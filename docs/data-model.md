# Modelo De Datos

## Convenciones

- Tablas en ingles y `snake_case`.
- Llaves primarias `uuid`.
- Fechas con `timestamptz`.
- Precios en centavos enteros para evitar errores de punto flotante.
- Etiquetas visibles en espanol y codigos internos estables en ingles.

## Enums

### `order_status`

- `new`: Nuevo
- `preparing`: En preparacion
- `shipped`: Enviado
- `delivered`: Entregado
- `cancelled`: Cancelado

### `payment_status`

- `simulated`: Pago simulado registrado
- `pending`: Pendiente
- `failed`: Fallido
- `refunded`: Reembolsado

## `categories`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `name` | `text` | Nombre visible |
| `slug` | `text` | Unico, usado en filtros |
| `description` | `text` | Descripcion corta |
| `image_url` | `text` | Opcional |
| `created_at` | `timestamptz` | Fecha de creacion |

Relacion: una categoria tiene muchos productos.

## `products`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `category_id` | `uuid` | FK a `categories.id` |
| `name` | `text` | Nombre visible |
| `slug` | `text` | Unico |
| `description` | `text` | Descripcion comercial |
| `price_cents` | `integer` | Precio actual |
| `compare_at_price_cents` | `integer` | Opcional |
| `images` | `jsonb` | Lista ordenada de URLs y alt text |
| `stock` | `integer` | Stock simple para MVP |
| `is_available` | `boolean` | Control de disponibilidad |
| `is_featured` | `boolean` | Producto destacado |
| `created_at` | `timestamptz` | Fecha de creacion |

Relacion: un producto pertenece a una categoria y puede aparecer en muchos
`order_items`.

## `customers`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `name` | `text` | Nombre del cliente |
| `email` | `text` | Correo |
| `phone` | `text` | Telefono |
| `address` | `text` | Direccion principal |
| `created_at` | `timestamptz` | Fecha de creacion |

Relacion: un cliente puede tener muchos pedidos.

## `orders`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `order_number` | `text` | Unico y visible al cliente |
| `customer_id` | `uuid` | FK a `customers.id` |
| `subtotal_cents` | `integer` | Suma de productos |
| `shipping_cents` | `integer` | Costo de envio |
| `total_cents` | `integer` | Total final |
| `payment_method` | `text` | Ejemplo: `simulated_card`, `cash_on_delivery` |
| `status` | `order_status` | Estado operativo |
| `delivery_method` | `text` | Ejemplo: envio local o pickup |
| `delivery_address` | `text` | Direccion capturada en checkout |
| `notes` | `text` | Opcional |
| `created_at` | `timestamptz` | Fecha de creacion |

Relacion: un pedido pertenece a un cliente, tiene muchos `order_items` y una
venta asociada.

## `order_items`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `order_id` | `uuid` | FK a `orders.id` |
| `product_id` | `uuid` | FK a `products.id`, opcional si el producto se elimina |
| `product_name` | `text` | Snapshot del nombre al comprar |
| `unit_price_cents` | `integer` | Snapshot del precio al comprar |
| `quantity` | `integer` | Cantidad comprada |
| `subtotal_cents` | `integer` | `unit_price_cents * quantity` |

Relacion: cada item pertenece a un pedido. El snapshot evita que cambios futuros
en productos alteren pedidos historicos.

## `sales`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `order_id` | `uuid` | FK unico a `orders.id` |
| `total_cents` | `integer` | Total de la venta |
| `payment_status` | `payment_status` | Estado de pago simulado |
| `created_at` | `timestamptz` | Fecha de registro |

Relacion: una venta pertenece exactamente a un pedido.

## `admin_profiles`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `user_id` | `uuid` | FK a usuario de Supabase Auth |
| `email` | `text` | Correo del administrador |
| `name` | `text` | Nombre interno |
| `created_at` | `timestamptz` | Fecha de alta |

Relacion: define que usuarios autenticados pueden entrar al area admin.

## Integridad

- `orders.customer_id` es obligatorio.
- `order_items.order_id` es obligatorio.
- `sales.order_id` es unico para evitar doble registro de venta.
- `products.slug` y `categories.slug` son unicos.
- `orders.order_number` es unico y no debe depender del `id` visible.
