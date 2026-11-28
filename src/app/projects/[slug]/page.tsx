import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, getProjectStaticParams } from '@/content/projects'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getProjectStaticParams()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: 'Project not found' }
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const sections = [
    ['Problem', project.problem],
    ['Approach', project.approach],
    ['Trade-offs', project.tradeoffs],
    ['Evaluation', project.evaluation],
  ] as const

  return (
    <article className="container max-w-4xl py-16 md:py-24">
      <Link
        href="/projects/"
        className="text-sm text-[var(--green)] underline underline-offset-4"
      >
        Back to projects
      </Link>
      <p className="eyebrow mt-10">Case study · {project.kind}</p>
      <h1 className="serif mt-4 text-5xl sm:text-6xl">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-xl leading-8 text-[var(--muted)]">
        {project.summary}
      </p>
      <div className="mt-12 grid gap-4 border-y border-[var(--line)] py-7 sm:grid-cols-3">
        <div>
          <p className="eyebrow">Type</p>
          <p className="mt-2">{project.kind}</p>
        </div>
        <div>
          <p className="eyebrow">Stack</p>
          <p className="mt-2">{project.stack}</p>
        </div>
        <div>
          <p className="eyebrow">Status</p>
          <p className="mt-2">{project.status}</p>
        </div>
      </div>
      <div className="mt-12 space-y-10">
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2 className="serif text-3xl">{title}</h2>
            <p className="mt-3 leading-7 text-[var(--muted)]">{body}</p>
          </section>
        ))}
      </div>
    </article>
  )
}
