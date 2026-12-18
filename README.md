# TortasFritas 2.0

App de delivery en un solo repo con pnpm workspaces.

## Estructura

| Carpeta           | Paquete            | Qué es                                                    |
| ----------------- | ------------------ | --------------------------------------------------------- |
| `apps/api`        | `api`              | Backend NestJS + TypeORM                                  |
| `apps/mobile`     | —                  | App Expo con los tres roles (todavía no creada)           |
| `packages/shared` | `@delivery/shared` | Enums, esquemas Zod y tipos que comparten la app y la API |

## Uso

Todo se instala y se corre desde la raíz del repo:

```bash
pnpm install     # instala todo y compila packages/shared
pnpm dev         # shared y API en modo watch
pnpm build       # compila shared y después la API
pnpm start:api   # arranca la API ya compilada
```

Las variables de entorno de la API van en `apps/api/.env`.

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
