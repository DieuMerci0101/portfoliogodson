import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/70">
          © 2026 {profile.fullName}, {profile.location}
        </p>
        <a
          href="#top"
          className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-ink/70 transition-all duration-300 hover:-translate-y-0.5 hover:text-ink"
        >
          Retour en haut
          <span className="grid size-8 place-items-center rounded-full border border-line transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUp className="size-4" />
          </span>
        </a>
      </div>
    </footer>
  )
}
