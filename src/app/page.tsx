import type { Metadata } from 'next'
import Link from 'next/link'
import { projects } from '@/content/projects'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Amiya Ranjan Maharana — Software Development Engineer',
    description:
      'AI agents, distributed systems, and data engineering.',
  },
}

export default function HomePage() {
  return (
    <>
      <section className="container grid gap-12 pb-24 pt-20 md:grid-cols-[1.25fr_.75fr] md:items-end md:pb-32 md:pt-28">
        <div>
          <p className="eyebrow mb-6">Software Development Engineer · Hyderabad, India</p>
          <h1 className="serif max-w-3xl text-5xl leading-[1.04] sm:text-6xl md:text-7xl">
            Amiya Ranjan Maharana
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
            I’m a Senior Software Engineer at Demandbase, where I build AI
            agents for sales and data pipelines for analytics. I have 10 years
            of experience building distributed systems, cloud-native services,
            and enterprise data workflows.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-[var(--green)] px-5 py-3 text-sm font-medium text-white hover:bg-[#174f3f]"
              href="/projects/"
            >
              Explore projects
            </Link>
            <Link
              className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-medium hover:border-[var(--green)]"
              href="/resume/"
            >
              View résumé
            </Link>
          </div>
        </div>
        <aside
          className="rounded-2xl bg-[#e9eee5] p-7 md:p-8"
          aria-label="Current focus"
        >
          <p className="eyebrow">Current focus</p>
          <p className="serif mt-5 text-3xl leading-tight">
            Sales AI agents, LLM evaluation, and retrieval for analytics.
          </p>
        </aside>
      </section>
      <section className="section-rule">
        <div className="container py-16 md:py-20">
          <h2 className="serif text-4xl">Selected work</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="rounded-2xl border border-[var(--line)] bg-white p-7"
              >
                <h3 className="serif text-2xl">
                  <Link
                    className="text-[var(--green)] underline underline-offset-4"
                    href={`/projects/${project.slug}/`}
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container grid gap-8 py-16 md:grid-cols-2 md:py-20">
        <Link
          href="/agentic-engineering/"
          className="group rounded-2xl bg-[var(--ink)] p-8 text-white transition-transform hover:-translate-y-1"
        >
          <p className="text-xs uppercase tracking-[.16em] text-[var(--lime)]">
            Working notes
          </p>
          <h2 className="serif mt-5 text-4xl">Agentic engineering</h2>
          <p className="mt-3 leading-7 text-white/70">
            A grounded view of where AI agents help, where they need oversight,
            and how to evaluate the work.
          </p>
          <span className="mt-6 inline-block text-sm text-[var(--lime)]">
            Read the approach
          </span>
        </Link>
        <Link
          href="/writing/"
          className="group rounded-2xl border border-[var(--line)] p-8 transition-colors hover:border-[var(--green)]"
        >
          <p className="eyebrow">Writing</p>
          <h2 className="serif mt-5 text-4xl">Notes from the work</h2>
          <p className="mt-3 leading-7 text-[var(--muted)]">
            I’ll publish technical writing when I have something useful and
            specific to share.
          </p>
          <span className="mt-6 inline-block text-sm font-medium text-[var(--green)]">
            Browse writing
          </span>
        </Link>
      </section>
    </>
  )
}
