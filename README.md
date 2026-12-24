# TortasFritas 2.0

App de delivery en un solo repo con pnpm workspaces.

## Estructura

| Carpeta           | Paquete            | Qué es                                                    |
| ----------------- | ------------------ | --------------------------------------------------------- |
| `apps/api`        | `api`              | Backend NestJS + TypeORM                                  |
| `apps/web`        | `web`              | Front web con Vite + React + TypeScript                   |
| `apps/mobile`     | —                  | App Expo con los tres roles (todavía no creada)           |
| `packages/shared` | `@delivery/shared` | Enums, esquemas Zod y tipos que comparten la app y la API |

## Uso

Todo se instala y se corre desde la raíz del repo:

```bash
pnpm install     # instala todo y compila packages/shared
pnpm dev         # shared, API y web en modo watch
pnpm build       # compila shared, la API y la web
pnpm dev:web     # solo la web
pnpm start:api   # arranca la API ya compilada
```

Las variables de entorno de la API van en `apps/api/.env`. Las de la web van en `apps/web/.env`
(copiar de `apps/web/.env.example`): `VITE_API_LOCAL` es la URL base de la API.

La API acepta llamadas del navegador desde `http://localhost:5173`. Para permitir otros
orígenes, definir `CORS_ORIGIN` en la API con las URLs separadas por coma.

## Paquete compartido

`@delivery/shared` se compila a JavaScript en `packages/shared/dist`, y eso es lo que
importa la API. `pnpm install` lo compila solo; mientras se edita, `pnpm dev` lo
recompila.

Para usarlo desde otro paquete del repo:

```json
"dependencies": {
  "@delivery/shared": "workspace:*"
}
```

## Deploy

Railway usa la raíz del repo como directorio del servicio y toma los comandos de
`railway.json`: `pnpm run build:api` para compilar y `pnpm run start:api` para arrancar.
