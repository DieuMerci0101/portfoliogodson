import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden lg:block"
      >
        <div className="absolute inset-y-[-12%] left-[20%] w-[150%] -skew-x-12 bg-accent" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        <div className="relative z-10">
          <Reveal y={16}>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Développeur full-stack à Lomé, Togo
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.6rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em]">
              GODSONDEV
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85 md:text-xl">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
              J'accompagne les marques et les entrepreneurs, de l'idée à la mise en ligne
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projets"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_18px_35px_-20px_rgba(196,85,47,0.9)]"
              >
                Voir mes projets
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-soft px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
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
          <div className="group relative mx-auto w-full max-w-[30rem] lg:max-w-none lg:pl-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-accent transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4 lg:hidden"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-[2rem] border-2 border-ink/20 transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1 lg:block"
            />
            <div className="relative overflow-hidden rounded-[2rem] border-[10px] border-paper-soft bg-mist shadow-[0_35px_90px_-35px_rgba(17,17,17,0.55)] transition-shadow duration-500 group-hover:shadow-[0_45px_110px_-35px_rgba(17,17,17,0.65)]">
              <img
                src="/photo-godson.jpg"
                alt="Portrait de Godson Patam, développeur full-stack"
                className="aspect-[4/5] w-full object-cover object-[50%_15%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                fetchPriority="high"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
