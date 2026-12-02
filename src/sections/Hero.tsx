import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section id="top" className="px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal y={16}>
            <p className="flex items-center gap-2 text-sm font-medium text-ink/70">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              Développeur full-stack · Lomé, Togo
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-[clamp(2.9rem,7vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              Godson Patam<span className="text-accent">.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 md:text-xl">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
              J'accompagne les marques et les entrepreneurs, de l'idée à la mise en ligne.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projets"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-ink-soft"
              >
                Voir mes projets
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-soft px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30"
              >
                Me contacter
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <SocialLinks size="sm" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.16} y={24}>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-[1.5rem] border border-line bg-mist">
              <img
                src="/photo-godson.jpg"
                alt="Portrait de Godson Patam, développeur full-stack"
                className="aspect-[4/5] w-full object-cover object-[50%_15%]"
                fetchPriority="high"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
