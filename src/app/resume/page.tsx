import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'HTML résumé for Amiya Ranjan Maharana, software developer.',
  alternates: { canonical: '/resume/' },
}

export default function ResumePage() {
  return (
    <article className="container max-w-4xl py-16 md:py-24">
      <p className="eyebrow">Résumé</p>
      <h1 className="serif mt-4 text-5xl sm:text-6xl">Amiya Ranjan Maharana</h1>
      <p className="mt-4 text-xl text-[var(--muted)]">Software developer</p>
      <div className="section-rule mt-12 grid gap-4 py-8 sm:grid-cols-[180px_1fr]">
        <h2 className="eyebrow">Profile</h2>
        <p className="max-w-2xl leading-7">
          Software developer with 10 years of experience, including 6–7 years
          working with Oracle EBS. Interested in applying broad
          software-development experience to thoughtful, reliable products and
          modern engineering workflows.
        </p>
      </div>
      <div className="section-rule grid gap-4 py-8 sm:grid-cols-[180px_1fr]">
        <h2 className="eyebrow">Experience</h2>
        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-semibold">
              Software Development Engineer II · Amazon
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">Started Apr 2022</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-[var(--muted)]">
              <li>
                Built event-driven processing with SNS, SQS, and Lambda, using
                DynamoDB for idempotency.
              </li>
              <li>Built Oracle EBS financial data ETL into an S3 data lake.</li>
              <li>Used CDK with canary deployments and automated rollback.</li>
            </ul>
          </section>
          <section>
            <h3 className="text-lg font-semibold">
              Application Development Engineer I · Amazon
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              May 2020 – Mar 2022
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-[var(--muted)]">
              <li>
                Worked on high-throughput accounts-receivable invoice ingestion
                and CSV invoice tooling.
              </li>
              <li>Tuned PL/SQL and automated period-close tasks.</li>
            </ul>
          </section>
          <section>
            <h3 className="text-lg font-semibold">Consultant · Deloitte USI</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Sep 2019 – Apr 2020
            </p>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              Worked on an ORMB migration and data validation, and an internal
              MERN digital asset portal.
            </p>
          </section>
          <section>
            <h3 className="text-lg font-semibold">
              Business Technology Analyst · Deloitte USI
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Nov 2016 – Aug 2019
            </p>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              Worked on ERP migration and reporting, along with Selenium and
              Jenkins automation.
            </p>
          </section>
        </div>
      </div>
      <div className="section-rule grid gap-4 py-8 sm:grid-cols-[180px_1fr]">
        <h2 className="eyebrow">Education</h2>
        <div>
          <h3 className="text-lg font-semibold">
            B.Tech, Electronics & Telecommunication Engineering
          </h3>
          <p className="mt-1 leading-7 text-[var(--muted)]">
            Veer Surendra Sai University of Technology · 2012–2016
          </p>
        </div>
      </div>
    </article>
  )
}
