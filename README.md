# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui.

## Secrets

Copy `.env.example` to `.env` and fill in an Infisical machine identity
(`INFISICAL_CLIENT_ID` / `INFISICAL_CLIENT_SECRET`), or leave those blank to log in as
yourself. `WEB_INFISICAL_PATH` and `API_INFISICAL_PATH` choose the Infisical folder for each
app.

`pnpm dev` (each app's `dev` script) injects the apps' secrets at runtime with
`infisical run` (`scripts/with-secrets.mjs`), so they are never written to disk. If you
still have `apps/web/.env.local` or `apps/api/.env.local` from the old
`pnpm pull-secrets`, delete them. Migrations are unchanged: `pnpm migrate` reads
`DATABASE_URL` from `packages/db/.env.local` or `.env.local`.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@dsc-hunt/ui/components/button";
```
