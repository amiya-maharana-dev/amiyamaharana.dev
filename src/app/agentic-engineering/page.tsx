import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Agentic engineering',
  description:
    'A practical, human-reviewed approach to agentic software engineering.',
  alternates: { canonical: '/agentic-engineering/' },
}

const principles = [
  [
    'Define the boundary',
    'Give an agent a bounded task, relevant context, and explicit acceptance criteria. Keep changes reviewable.',
  ],
  [
    'Keep a human accountable',
    'A person owns the outcome, reviews changes, and approves consequential actions such as publishing or handling sensitive data.',
  ],
  [
    'Evaluate the result',
    'Use tests and direct inspection to check behavior. A plausible explanation is not evidence that software works.',
  ],
  [
    'Record limitations',
    'Note where tools were uncertain, what failed, and what still needs human judgment. Treat experiments as experiments.',
  ],
]

export default function AgenticEngineeringPage() {
  return (
    <section className="container max-w-5xl py-20 md:py-28">
      <p className="eyebrow">Practice & perspective</p>
      <h1 className="serif mt-4 max-w-4xl text-5xl leading-tight sm:text-6xl">
        Useful agents need clear boundaries and accountable review.
      </h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
        At Demandbase, I built a sales research agent and used offline
        evaluations to refine its tool selection and system prompts. I use the
        principles below to assess agentic workflows.
      </p>
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
        {principles.map(([title, body], index) => (
          <article key={title} className="bg-white p-7 md:p-9">
            <span className="text-xs font-semibold text-[var(--green)]">
              0{index + 1}
            </span>
            <h2 className="serif mt-4 text-3xl">{title}</h2>
            <p className="mt-3 leading-7 text-[var(--muted)]">{body}</p>
          </article>
        ))}
      </div>
      <div className="mt-10 rounded-2xl bg-[#e9eee5] p-7 md:p-9">
        <h2 className="text-lg font-semibold">
          A documented example: this site
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
          For this portfolio, an existing handoff and reviewed implementation
          checklist guided the build. The assistant implemented the site, then
          lint, type checking, automated tests, and a production build were used
          as checks. A human remains responsible for reviewing résumé claims and
          approving any public launch. This is a small site-building workflow,
          not a deployed agent system.
        </p>
      </div>
    </section>
  )
}
