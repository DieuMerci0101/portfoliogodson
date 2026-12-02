import { Briefcase, GraduationCap } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { education, experiences, type TimelineEntry } from '../data/profile'

function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={`${item.date}-${item.title}`} className="timeline-item group">
          <p className="timeline-date">{item.date}</p>
          <h4 className="timeline-title">{item.title}</h4>
          <p className="timeline-company">{item.company}</p>
          <p className="timeline-desc">{item.description}</p>
        </li>
      ))}
    </ol>
  )
}

export function Experience() {
  return (
    <section id="experience" className="border-t border-line px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold text-accent">Parcours</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
            Expérience & Formation
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.12}>
            <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.02em]">
              <span className="grid size-9 place-items-center rounded-xl bg-ink text-paper">
                <Briefcase className="size-4" strokeWidth={1.8} />
              </span>
              Expérience professionnelle
            </h3>
            <div className="mt-8">
              <Timeline items={experiences} />
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.02em]">
              <span className="grid size-9 place-items-center rounded-xl bg-ink text-paper">
                <GraduationCap className="size-4" strokeWidth={1.8} />
              </span>
              Formation
            </h3>
            <div className="mt-8">
              <Timeline items={education} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
