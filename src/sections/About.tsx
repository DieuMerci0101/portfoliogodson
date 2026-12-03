import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { profile, skills, techStack } from '../data/profile'
import { EASE } from '../lib/motion'

export function About() {
  const reduce = useReducedMotion()

  return (
    <section id="apropos" className="border-t border-line px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="hidden lg:block">
          <div className="group relative mx-auto w-full max-w-[24rem] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 h-[78%] w-[82%] rounded-bl-[2rem] border-b-[12px] border-l-[12px] border-accent"
            />
            <div
              aria-hidden="true"
              className="absolute -top-4 right-0 h-3 w-[88%] rotate-[9deg] rounded-full bg-accent"
            />
            <div className="relative z-10 overflow-hidden rounded-[2rem] border-[10px] border-paper-soft bg-mist shadow-[0_35px_80px_-40px_rgba(17,17,17,0.5)] transition-shadow duration-500 group-hover:shadow-[0_45px_100px_-40px_rgba(17,17,17,0.6)]">
              <img
                src="/photo-about.jpg"
                alt="Portrait de Godson Patam, développeur full-stack"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-semibold text-accent">À propos</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.03em] md:text-5xl">
              Pourquoi travailler avec moi ?
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/80 md:text-lg">
              {profile.bio}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-5 flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-paper-soft px-3 py-1.5 text-[13px] font-medium text-ink/80 transition-colors duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <motion.div
              className="mt-9 space-y-5"
              initial={reduce ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
              }}
            >
              {skills.map((skill) => (
                <div key={skill.label}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm font-semibold text-ink">{skill.label}</p>
                    <span className="font-display text-sm font-bold text-accent">
                      {skill.value}%
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-mist-deep">
                    <motion.div
                      className="h-full origin-left rounded-full bg-accent"
                      style={{ width: `${skill.value}%` }}
                      variants={
                        reduce
                          ? undefined
                          : { hidden: { scaleX: 0 }, show: { scaleX: 1 } }
                      }
                      transition={reduce ? { duration: 0 } : { duration: 1, ease: EASE }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </Reveal>

          <Reveal delay={0.32}>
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
