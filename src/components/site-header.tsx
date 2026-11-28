import Link from 'next/link'

const links = [
  ['Projects', '/projects/'],
  ['Writing', '/writing/'],
  ['Resume', '/resume/'],
  ['Agentic engineering', '/agentic-engineering/'],
] as const

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--line)]">
      <div className="container flex min-h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-semibold tracking-tight"
          aria-label="Amiya Maharana home"
        >
          AM<span className="text-[var(--green)]">.</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 text-sm text-[var(--muted)]"
        >
          {links.map(([label, href]) => (
            <Link
              className="transition-colors hover:text-[var(--ink)]"
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
