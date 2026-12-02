import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/profile'

export function Projects() {
  return (
    <section id="projets" className="border-t border-line px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-sm font-semibold text-accent">Projets</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                Quelques réalisations
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <a
              href="https://github.com/DieuMerci0101"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
            >
              Voir sur GitHub
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 0.04, 0.2)}>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_30px_60px_-40px_rgba(17,17,17,0.55)]"
              >
                <div className="overflow-hidden bg-mist">
                  <img
                    src={project.image}
                    alt={`Aperçu du projet ${project.title}`}
                    loading="lazy"
                    className="project-img aspect-[16/10] w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex items-center justify-between gap-4 text-[13px] font-medium text-ink/70">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent md:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/80">
                    {project.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
                    <span className="text-[13px] text-ink/70">
                      {project.tags.slice(0, 3).join(', ')}
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:rotate-6 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
