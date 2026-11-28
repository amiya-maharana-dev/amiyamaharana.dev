import type { Metadata } from 'next'
import Link from 'next/link'
import { projects } from '@/content/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected software projects and case studies by Amiya Maharana.',
  alternates: { canonical: '/projects/' },
}

export default function ProjectsPage() {
  return (
    <section className="container min-h-[55vh] py-20 md:py-28">
      <p className="eyebrow">Projects</p>
      <h1 className="serif mt-4 text-5xl sm:text-6xl">A record of the work.</h1>
      <div className="mt-12 max-w-3xl rounded-2xl border border-[var(--line)] bg-white p-8 md:p-10">
        {projects.map((project) => (
          <article key={project.slug}>
            <p className="eyebrow">
              {project.kind} · {project.status}
            </p>
            <h2 className="serif mt-3 text-3xl">{project.title}</h2>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              {project.summary}
            </p>
            <Link
              className="mt-6 inline-flex font-medium text-[var(--green)] underline underline-offset-4"
              href={`/projects/${project.slug}/`}
            >
              Read the case study
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-8 max-w-2xl leading-7 text-[var(--muted)]">
        Additional professional case studies will be published when the project
        details and outcomes have been reviewed.
      </p>
    </section>
  )
}
