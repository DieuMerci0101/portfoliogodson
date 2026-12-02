import { ArrowUpRight, Download, MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { profile, socials } from '../data/profile'

export function Contact() {
  return (
    <section id="contact" className="border-t border-line px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="text-sm font-semibold text-accent">Contact</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
              Travaillons ensemble
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/85 md:text-lg">
              Écrivez-moi pour discuter de votre projet ou simplement échanger — je réponds
              rapidement
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-8 inline-flex max-w-full items-center gap-3 font-display text-xl font-semibold tracking-[-0.02em] underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-2xl md:text-3xl"
            >
              <span className="break-all">{profile.email}</span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>

          <Reveal delay={0.26}>
            <a
              href="/CV_Esso-wazam_Godson_PATAM.pdf?v=2"
              download="CV_Esso-wazam_Godson_PATAM.pdf"
              aria-label="Télécharger mon CV au format PDF"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-paper-soft px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              Télécharger mon CV
              <Download className="size-4" />
            </a>
          </Reveal>
        </div>

        <div className="lg:pt-1">
          <Reveal delay={0.12}>
            <p className="text-sm font-semibold text-accent">Retrouvez-moi</p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-4 flex flex-col divide-y divide-line border-y border-line">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-3.5 text-base font-medium text-ink transition-all duration-300 hover:pl-1 hover:text-accent"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-ink/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-6 flex items-center gap-2 text-sm text-ink/75">
              <MapPin className="size-4 text-accent" />
              {profile.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
