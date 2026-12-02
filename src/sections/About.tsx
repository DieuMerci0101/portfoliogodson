import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'

export function About() {
  return (
    <section id="apropos" className="border-t border-line px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <Reveal>
          <p className="text-sm font-semibold text-accent">À propos</p>
        </Reveal>

        <div>
          <Reveal delay={0.08}>
            <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.03em] md:text-5xl">
              Je conçois des produits web simples et solides
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/80 md:text-lg">
              {profile.bio}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/80 md:text-lg">
              Mon approche tient en trois mots : comprendre, construire, soigner — du design à la
              mise en ligne, je m'occupe de tout avec le souci du détail
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
            >
              Parlons de votre projet
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
