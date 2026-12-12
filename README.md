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

## Git hooks

`pnpm install` sets up [husky](https://typicode.github.io/husky/) hooks that mirror the CI
Quality Gate, so problems surface before a PR does:

| Hook       | Runs                                                                                                                                                                                           | Time          |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| pre-commit | `lint-staged`: prettier `--write` on staged files, then `eslint --fix` on staged `.ts`/`.tsx` from the package that owns them (re-staged automatically), then `pnpm typecheck` (turbo, cached) | a few seconds |
| pre-push   | `pnpm check`: prettier `--check`, `turbo lint typecheck`, then `pnpm build:local` (web with secrets injected from Infisical, plus the api build)                                               | ~30–60s       |

Run `pnpm check` yourself at any time, and `pnpm format` to format the whole repo. Skip a hook
once with `git commit --no-verify` or `git push --no-verify` (CI still runs the same checks).
Don't run `pnpm ci`: that's pnpm's built-in clean install, and it deletes `node_modules`.

`pnpm build:local` builds with secrets injected from Infisical; plain `pnpm build` is what CI
and Vercel run, with their own environment, so it fails locally on missing secrets.

**GitHub Desktop / VS Code Source Control.** The hooks run there too. On macOS, GUI apps don't
load your shell profile, so if Node or pnpm comes from nvm, fnm, or `PNPM_HOME`, the hook fails
with "pnpm not found on PATH". Husky sources `~/.config/husky/init.sh` before every hook, so
put your PATH setup there once:

```sh
# ~/.config/husky/init.sh — pick what matches your setup
export NVM_DIR="$HOME/.nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
export PNPM_HOME="$HOME/Library/pnpm"; export PATH="$PNPM_HOME:$PATH"
```

**Windows.** Hooks run through Git for Windows' `sh`, which GitHub Desktop bundles too.
`.gitattributes` keeps `.husky/` files on LF line endings, because CRLF breaks `sh`.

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
