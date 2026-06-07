# Fincore Frontend

SPA React para administracion de cuentas, transacciones, cambios de estado, auditoria y autenticacion JWT.

## Stack

- React 19
- TypeScript
- Vite
- React Router
- Axios
- TanStack Query
- React Hook Form
- Zod
- Material UI
- OpenAPI Generator `typescript-axios`

## Requisitos

- Node.js 20 o superior
- Backend Fincore ejecutandose y exponiendo los endpoints definidos en `docs/openapi.json`

## Instalacion

```bash
npm install
```

## Configuracion

La URL base del backend se configura con `VITE_API_BASE_URL`.

```bash
VITE_API_BASE_URL=http://localhost:5051 npm run dev
```

El archivo `.env` incluido apunta a `http://localhost:5051`. Si no se define la variable, la aplicacion usa `http://localhost:5000`.

## Generar Cliente OpenAPI

El cliente se genera exclusivamente desde el contrato local:

```bash
npm run generate:api
```

Salida:

```text
src/api/generated
```

No editar manualmente los archivos generados. Todo acceso HTTP de la aplicacion pasa por este cliente y por los servicios en `src/services`.

## Ejecutar

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Autenticacion

El contrato disponible expone `POST /api/auth/test-token` con `TestTokenRequest.userName`. La pantalla solicita usuario y password porque es parte del flujo de UI, pero solo envia `userName`, ya que el contrato no define un campo de password.

El JWT se guarda en `sessionStorage`. Ante respuestas `401`, el interceptor limpia la sesion y redirige a `/login`.

## Estructura

```text
src/
  api/          cliente generado, instancia Axios e interceptores
  components/   componentes reutilizables
  features/     auth y sesion
  hooks/        hooks de TanStack Query
  layouts/      layout principal
  pages/        pantallas
  routes/       rutas y proteccion
  services/     llamadas HTTP via cliente OpenAPI
  types/        tipos compartidos
  utils/        errores y formato
```
