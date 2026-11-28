# Architecture

## Runtime and rendering

This is a Next.js App Router site. Routes are React server components unless a component explicitly needs client-side interaction. `next.config.ts` enables static export with trailing slashes, so pages must be renderable at build time and must not depend on server actions, API routes, or request-time data.

## Boundaries

- `src/app/` owns route composition, page metadata, the root layout, global styles, `robots.txt`, and the sitemap.
- `src/components/` holds shared site chrome used by the root layout, currently the header and footer.
- `src/content/` holds project records and small helpers used by the home, projects, and project detail routes.
- `tests/` contains Node.js tests for content invariants and static route parameters.

The `@/*` TypeScript alias points to `src/*`. Prefer direct imports across these existing boundaries. Add another abstraction only when it removes repeated behavior or clarifies ownership.

## Project page data flow

`src/content/projects.ts` is the source of project data. The projects index and home page render that data. The dynamic project route uses the same records to generate static parameters and metadata, then renders a matching record or calls `notFound()` for an unknown slug.

## Quality and deployment

GitHub Actions runs lint, TypeScript checking, tests, and a production build on pull requests and pushes to `main`. The production build creates the static export in `out/`. See `docs/deployment.md` for Cloudflare Pages configuration and checks after the first deployment.
