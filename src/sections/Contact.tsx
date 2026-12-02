import { ArrowUpRight, Download, MapPin, Phone } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { BrandIcon } from '../components/BrandIcons'
import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/profile'

export function Contact() {
  const whatsappHref = `https://wa.me/${profile.phoneRaw.replace('+', '')}?text=${encodeURIComponent(profile.whatsappMessage)}`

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

          <Reveal delay={0.23}>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${profile.phoneRaw}`}
                aria-label={`Appeler le ${profile.phone}`}
                className="group inline-flex items-center gap-2 font-display text-lg font-semibold tracking-[-0.02em] transition-colors hover:text-accent md:text-xl"
              >
                <Phone className="size-4 text-accent transition-transform duration-300 group-hover:-rotate-6" />
                {profile.phone}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Discuter sur WhatsApp avec Godson"
                title="Discuter sur WhatsApp"
                className="group grid size-10 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_20px_-12px_rgba(37,211,102,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1FB855]"
              >
                <BrandIcon
                  name="WhatsApp"
                  className="size-5 transition-transform duration-300 group-hover:scale-110"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <a
              href="/CV_Esso-wazam_Godson_PATAM.pdf?v=3"
              download="CV_Esso-wazam Godson_PATAM.pdf"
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
            <SocialLinks className="mt-4" />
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
