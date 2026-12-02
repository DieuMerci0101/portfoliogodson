import { Code2, Palette, Server, Wrench } from 'lucide-react'
import type { ComponentType } from 'react'
import { Reveal } from '../components/Reveal'
import { services } from '../data/profile'

const iconMap: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  code: Code2,
  server: Server,
  palette: Palette,
  wrench: Wrench,
}

export function Services() {
  return (
    <section id="services" className="border-t border-line bg-mist/60 px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold text-accent">Services</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
            Ce que je peux faire pour vous
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">
            Un accompagnement complet, de la première maquette à la mise en production.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon]

            return (
              <Reveal key={service.title} delay={Math.min(index * 0.05, 0.2)}>
                <div className="group h-full rounded-2xl border border-line bg-paper-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-35px_rgba(17,17,17,0.5)] md:p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-ink text-paper transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-accent">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent md:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
