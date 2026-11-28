export type Project = {
  slug: string
  title: string
  kind: string
  summary: string
  stack: string
  status: string
  problem: string
  approach: string
  tradeoffs: string
  evaluation: string
}

export const projects: Project[] = [
  {
    slug: 'portfolio-site',
    title: 'Building this portfolio',
    kind: 'Personal project',
    summary: 'A static Next.js portfolio with accessible navigation, typed case studies, and automated build checks.',
    stack: 'Next.js · TypeScript · Tailwind',
    status: 'Initial implementation',
    problem: 'Create a professional home for future opportunities without inventing project history, publishing unapproved contact details, or overstating current AI work.',
    approach: 'The app uses Next.js App Router with TypeScript and Tailwind, exports static pages, and keeps the experience accessible with semantic landmarks, a skip link, keyboard focus styling, responsive navigation, and reduced-motion handling. Content uses honest empty states while experience and links await detailed review.',
    tradeoffs: 'Static export keeps hosting simple and avoids a server dependency. The first version therefore avoids dynamic content, a CMS, server actions, analytics, and interactive features that do not yet solve a real need.',
    evaluation: 'The project includes lint, TypeScript, automated test, and production build checks in local commands and GitHub Actions. No usage, performance, or business outcome metrics are claimed.',
  },
  {
    slug: 'event-driven-financial-data',
    title: 'Event-driven financial data processing',
    kind: 'Selected work example · Amazon',
    summary: 'Helped move a financial workflow from a daily batch cycle to near-real-time event processing.',
    stack: 'SNS · SQS · Lambda · DynamoDB',
    status: 'Professional work',
    problem: 'Downstream consumers depended on a daily batch cycle for updated data.',
    approach: 'Designed an event pipeline with SNS, SQS, and Lambda to process and enrich data for downstream consumers. Implemented DynamoDB-backed idempotency for distributed processing.',
    tradeoffs: 'Asynchronous processing shortens the wait for updates and decouples consumers. Consumers also need to handle retries and duplicate deliveries safely.',
    evaluation: 'The move to event-driven processing cut the wait for downstream consumers from a daily cycle to minutes.',
  },
  {
    slug: 'receivables-automation',
    title: 'Receivables ingestion and period-close automation',
    kind: 'Selected work example · Amazon',
    summary: 'Worked on high-throughput accounts-receivable invoice ingestion, supporting CSV invoice tooling, PL/SQL tuning, and period-close automation.',
    stack: 'Oracle EBS · PL/SQL · CSV tooling',
    status: 'Professional work',
    problem: 'Accounts-receivable operations needed support for invoice ingestion and recurring period-close tasks.',
    approach: 'Contributed to invoice ingestion, CSV invoice tooling, database query tuning, and automation around period close.',
    tradeoffs: 'A custom CSV invoice tool reduced dependence on a third-party tool. It also made input handling and ongoing maintenance part of the team’s responsibilities.',
    evaluation: 'PL/SQL tuning and workflow changes shortened the month-end close, and automated close reports reduced manual work for accounting teams.',
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getProjectStaticParams(): { slug: string }[] {
  return projects.map(({ slug }) => ({ slug }))
}
