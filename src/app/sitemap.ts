import type { MetadataRoute } from 'next'
import { getProjectStaticParams } from '@/content/projects'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const fixedRoutes = ['', '/projects/', '/writing/', '/resume/', '/agentic-engineering/']
  const projectRoutes = getProjectStaticParams().map(({ slug }) => `/projects/${slug}/`)
  return [...fixedRoutes, ...projectRoutes].map((path) => ({ url: `https://amiyamaharana.dev${path}` }))
}
