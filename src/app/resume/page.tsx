import type { Metadata } from 'next'
import { resume } from '@/content/resume'

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Résumé of Amiya Ranjan Maharana, Senior Software Engineer at Demandbase, with 10 years of experience spanning distributed systems, data engineering, and AI agents.',
  alternates: { canonical: '/resume/' },
}

export default function ResumePage() {
  return (
    <article className="container max-w-5xl py-16 md:py-24">
      <header className="max-w-3xl">
        <p className="eyebrow">Résumé</p>
        <h1 className="serif mt-4 text-5xl sm:text-6xl">
          Amiya Ranjan Maharana
        </h1>
        <p className="mt-4 text-xl text-[var(--muted)]">
          Software Development Engineer
        </p>
        <p className="mt-2 text-sm text-[var(--muted)]">Hyderabad, India</p>
        <a
          className="mt-2 inline-block text-sm text-[var(--green)] underline underline-offset-4"
          href={resume.linkedin}
        >
          LinkedIn
        </a>
      </header>

      <section className="section-rule mt-10 grid gap-4 py-8 md:grid-cols-[150px_minmax(0,1fr)] md:gap-8">
        <h2 className="eyebrow">Profile</h2>
        <p className="max-w-3xl text-lg leading-8">{resume.profile}</p>
      </section>

      <section className="section-rule grid gap-4 py-8 md:grid-cols-[150px_minmax(0,1fr)] md:gap-8">
        <h2 className="eyebrow">Experience</h2>
        <div className="space-y-10">
          {resume.roles.map((role) => (
            <article
              key={`${role.company}-${role.title}`}
              className="border-l border-[var(--line)] pl-5 sm:pl-7"
            >
              <header>
                <h3 className="text-lg font-semibold">
                  {role.title} · {role.company}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{role.dates}</p>
              </header>
              <div className="mt-5 space-y-6">
                {role.groups.map((group) => (
                  <section key={group.title}>
                    <h4 className="font-semibold">{group.title}</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 leading-7 text-[var(--muted)]">
                      {group.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
                <span className="font-semibold text-[var(--ink)]">
                  Technologies
                </span>{' '}
                {role.stack}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-rule grid gap-4 py-8 md:grid-cols-[150px_minmax(0,1fr)] md:gap-8">
        <h2 className="eyebrow">Skills</h2>
        <dl className="grid gap-5 sm:grid-cols-2">
          {resume.skills.map((skill) => (
            <div key={skill.title}>
              <dt className="font-semibold">{skill.title}</dt>
              <dd className="mt-1 leading-7 text-[var(--muted)]">
                {skill.items}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-rule grid gap-4 py-8 md:grid-cols-[150px_minmax(0,1fr)] md:gap-8">
        <h2 className="eyebrow">Education</h2>
        <div className="space-y-6">
          {resume.education.map((item) => (
            <article key={`${item.institution}-${item.qualification}`}>
              <h3 className="font-semibold">{item.qualification}</h3>
              <p className="mt-1 leading-7 text-[var(--muted)]">
                {item.institution} · {item.dates} · {item.result}
              </p>
            </article>
          ))}
        </div>
      </section>
    </article>
  )
}
