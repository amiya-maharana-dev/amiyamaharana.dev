# Deployment

The app is configured for a static export (`output: 'export'`) and can be hosted on Cloudflare Pages without a server runtime.

## Cloudflare Pages setup

1. Push this repository to GitHub and select **Create a project → Connect to Git** in Cloudflare Pages.
2. Select the `main` branch and the **Next.js (Static HTML Export)** framework preset. Cloudflare's preset uses `npx next build` and `out` as the output directory; either the preset build command or `npm run build` works for this repository.
3. The repository pins the build environment to Node.js 24 with `.node-version`. Cloudflare Pages also supports selecting a version with the `NODE_VERSION` build variable.
4. Let the first build complete, then add `amiyamaharana.dev` and `www.amiyamaharana.dev` under the Pages custom domains panel. Follow Cloudflare's DNS instructions and choose one canonical hostname with a redirect for the other.
5. Confirm HTTPS, the canonical host redirect, and the generated `/sitemap.xml`, `/robots.txt`, and `/404.html` routes after deployment.

Cloudflare Pages creates preview deployments for pull requests when connected to GitHub. The GitHub Actions workflow also runs lint, type checking, tests, and a production build for pull requests and pushes to `main`.

See Cloudflare's [Next.js static export guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) and [Pages build image documentation](https://developers.cloudflare.com/pages/configuration/build-image/) for current setup details.

## Static export notes

The site uses no server actions, API routes, runtime secrets, or dynamic image optimization. Additions should remain compatible with static export or be consciously moved to a host that supports the required runtime. The project has no contact address or PDF résumé until those details are supplied and approved.
