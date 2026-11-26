import { ArrowUp } from 'lucide-react'
import { socials } from './contact'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <p className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded bg-primary font-mono text-[10px] text-primary-foreground">
            HT
          </span>
          © {new Date().getFullYear()} Hamza Tahir
        </p>

        <div className="flex items-center gap-1">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid size-9 place-items-center rounded-full transition-colors hover:bg-secondary hover:text-foreground"
            >
              <s.icon className="size-4" />
            </a>
          ))}
          <a
            href="#home"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 transition-colors hover:bg-secondary hover:text-foreground"
          >
            Back to top
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
