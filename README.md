# amiyamaharana.dev

Personal portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS. The site is exported as static files for hosting without a server runtime.

## Local development

Use Node.js 24 (`.node-version`) and npm.

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

GitHub Actions runs these checks for pull requests and pushes to `main`.

## Project structure

- `src/app/` contains routes, the root layout, global styles, and metadata.
- `src/components/` contains shared site components.
- `src/content/` contains project records and lookup helpers.
- `tests/` contains focused Node.js tests.
- `docs/deployment.md` describes the Cloudflare Pages setup and static export constraints.
- `ARCHITECTURE.md` documents the main boundaries and data flow. `AGENTS.md` gives repository-specific instructions to coding agents.

## Deployment

The project is configured for static export and documented for Cloudflare Pages. See [docs/deployment.md](docs/deployment.md) for setup and post-deployment checks.
