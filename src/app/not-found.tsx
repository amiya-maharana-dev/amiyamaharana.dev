import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container min-h-[55vh] py-24">
      <p className="eyebrow">404 · Not found</p>
      <h1 className="serif mt-4 text-6xl">This page isn’t here.</h1>
      <p className="mt-5 text-[var(--muted)]">
        The address may be outdated or mistyped.
      </p>
      <Link
        className="mt-8 inline-flex rounded-full bg-[var(--green)] px-5 py-3 text-sm text-white"
        href="/"
      >
        Back to home
      </Link>
    </section>
  )
}
