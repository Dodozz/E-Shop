# Setup

## Requisitos futuros

- Node.js LTS.
- npm.
- Cuenta de Supabase.
- Proyecto Supabase con PostgreSQL.
- Cuenta de Vercel para deployment futuro.

## Estado actual

La Fase 6 deja una aplicacion Next.js ejecutable con Tailwind CSS v4, landing,
navegacion, catalogo mock, producto individual, carrito, checkout simulado,
confirmacion, panel administrativo con login local, validaciones de calidad y
documentacion de entrega. No hay conexion a Supabase ni autenticacion real
todavia.

## Acceso admin demo

- URL: `http://localhost:3000/admin/login`
- Correo: `admin@eshop.local`
- Contrasena: `demo1234`

## Preparacion de variables

Cuando inicie la integracion con Supabase:

1. Copiar `.env.example` a `.env.local`.
2. Configurar `NEXT_PUBLIC_SUPABASE_URL`.
3. Configurar `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
4. Configurar `SUPABASE_SECRET_KEY` solo para operaciones server-side.
5. Configurar `NEXT_PUBLIC_SITE_URL`.
6. Configurar `NEXT_PUBLIC_STORE_NAME`.
7. Configurar `ADMIN_EMAIL_ALLOWED` si se usa allow-list inicial.
8. No compartir `.env.local`.

## Instalacion local

```bash
npm install
npm run dev
```

Servidor local esperado: `http://localhost:3000`.

## Supabase previsto

1. Crear proyecto Supabase.
2. Crear enums y tablas del modelo documentado.
3. Configurar RLS.
4. Crear usuario administrador.
5. Registrar el usuario en `admin_profiles`.
6. Cargar categorias y productos iniciales.

## Validacion manual

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run check
```

La validacion esperada es que lint, typecheck, pruebas y build terminen sin
errores.
