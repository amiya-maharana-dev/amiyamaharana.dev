import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Technical writing and notes from Amiya Maharana.',
  alternates: { canonical: '/writing/' },
}

export default function WritingPage() {
  return (
    <section className="container min-h-[55vh] py-20 md:py-28">
      <p className="eyebrow">Writing</p>
      <h1 className="serif mt-4 text-5xl sm:text-6xl">Ideas, made useful.</h1>
      <div className="mt-12 max-w-2xl rounded-2xl bg-[#e9eee5] p-8">
        <h2 className="text-lg font-semibold">No articles published yet</h2>
        <p className="mt-3 leading-7 text-[var(--muted)]">
          I’m working on notes that connect engineering ideas to real decisions.
          This page will be updated when the first piece is ready.
        </p>
      </div>
    </section>
  )
}
