# Instructions for coding agents

## Project constraints

- Keep the site compatible with Next.js static export. The build writes static files to `out/` for hosting without a server runtime.
- Keep route-specific UI in `src/app/`, shared site UI in `src/components/`, and portfolio records in `src/content/` unless a real need requires a different boundary.
- App Router pages are server components by default. Add client components only for browser interaction that needs them.
- Preserve accessible semantics, keyboard navigation, responsive layouts, and reduced-motion support.
- Keep résumé and project claims grounded in supplied content. Do not invent personal details, metrics, or achievements.
- Avoid new dependencies and abstractions when existing platform features and project patterns are sufficient.

## Before finishing a change

- Run the relevant checks. For broad changes, run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
- Keep generated output (`.next/`, `out/`) and local environment files out of commits.
- Update `README.md`, `ARCHITECTURE.md`, or `docs/deployment.md` when a change makes their guidance inaccurate.
