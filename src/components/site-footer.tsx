import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="section-rule mt-24 py-8">
      <div className="container flex flex-col justify-between gap-3 text-sm text-[var(--muted)] sm:flex-row">
        <p>© {new Date().getFullYear()} Amiya Ranjan Maharana</p>
        <div className="flex gap-5">
          <Link href="/resume/">Resume</Link>
          <Link href="/agentic-engineering/">How I work</Link>
        </div>
      </div>
    </footer>
  )
}
