import { Container, Logo } from '@/components/ui'
import { FOOTER_COLUMNS, FOOTER_TAGLINE } from '@/config/site'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0708] text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[28ch] text-sm leading-relaxed text-white/55">{FOOTER_TAGLINE}</p>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">{column.title}</p>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-8 text-xs text-white/45 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Monetunes</p>
        <p>Music rights infrastructure for artists, labels, and publishers.</p>
      </Container>
    </footer>
  )
}
