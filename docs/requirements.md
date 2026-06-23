# Requisitos

## Objetivo del MVP

Crear una primera version funcional de tienda e-commerce, profesional y
presentable a cliente, preparada para evolucionar a produccion.

## Usuario final

Debe poder:

- Ver una pagina de inicio atractiva.
- Explorar un catalogo de productos.
- Filtrar productos por categoria.
- Ver detalle individual de producto.
- Agregar productos al carrito.
- Modificar cantidades.
- Eliminar productos del carrito.
- Completar checkout simulado.
- Generar un pedido.
- Ver confirmacion de pedido.

## Administrador

Debe poder:

- Iniciar sesion como administrador.
- Ver lista de pedidos.
- Consultar detalle de cada pedido.
- Ver informacion del cliente.
- Ver productos comprados.
- Ver metodo de pago.
- Ver direccion o metodo de entrega.
- Cambiar estado del pedido.

## Ventas

El sistema debe:

- Registrar cada pedido como venta.
- Mostrar total de ventas.
- Mostrar numero de pedidos.
- Mostrar productos vendidos.
- Mostrar pedidos recientes.

## Estados de pedido

Etiquetas visibles:

- Nuevo
- En preparacion
- Enviado
- Entregado
- Cancelado

Codigos internos propuestos:

- `new`
- `preparing`
- `shipped`
- `delivered`
- `cancelled`

## Fuera de alcance

No se implementara en el MVP:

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

## Criterios de aceptacion de Fase 1

- Existe documentacion inicial completa en `docs/`.
- Existe `PROJECT_CONTEXT.md`.
- Existe `.env.example` sin secretos reales.
- Existe `README.md` con instrucciones iniciales.
- Existe una propuesta clara de modelo de datos.
- Existe una propuesta clara de rutas publicas y admin.
- Existe un orden de implementacion por fases.
- No se implementan checkout, panel completo ni integraciones reales.
