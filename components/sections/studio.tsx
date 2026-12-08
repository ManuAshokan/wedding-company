import Image from "next/image";

import { site, studio } from "@/lib/content";
import { SectionLabel } from "@/components/ui/section-label";
import { TextReveal } from "@/components/ui/text-reveal";
import { Reveal } from "@/components/ui/reveal";
import { ArrowUpRight } from "@/components/ui/icons";

export function Studio() {
  return (
    <section id="studio" className="relative py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full border border-clay/35"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                  <Image
                    src={studio.image}
                    alt={studio.alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1023px) 92vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(18,12,8,0.28))]" />
                  <p className="vertical-label absolute right-4 top-5 text-[0.55rem] uppercase tracking-[0.3em] text-[#f8f0e3]/80">
                    Mara &amp; Elias — Santa Ynez
                  </p>
                </div>
              </div>
              <p className="mt-6 text-[0.56rem] uppercase tracking-[0.22em] text-muted">
                Portrait — the two of us, at home in the vineyard
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel index="06">The studio</SectionLabel>

            <TextReveal
              as="h2"
              split="lines"
              className="section-title mt-6 max-w-[17ch] text-ink md:mt-8"
            >
              {studio.title[0]}{" "}
              <em className="script text-clay">{studio.title[1]}</em>
            </TextReveal>

            <div className="mt-8 space-y-5">
              {studio.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="max-w-[52ch] text-[0.94rem] leading-[1.85] text-ink-soft"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
              {studio.facts.map((fact) => (
                <div key={fact.name}>
                  <dt className="font-display text-lg font-light text-ink">
                    {fact.name}
                  </dt>
                  <dd className="mt-1 text-[0.6rem] uppercase leading-relaxed tracking-[0.16em] text-muted">
                    {fact.role}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
              <p className="script text-[2rem] leading-none text-clay">
                — {studio.signature}
              </p>
              <a
                href="#inquire"
                className="group inline-flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink-soft transition-colors hover:text-ink"
              >
                Begin a conversation
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors group-hover:border-ink">
                  <ArrowUpRight />
                </span>
              </a>
            </div>

            <p className="mt-8 text-[0.66rem] uppercase tracking-[0.18em] text-muted">
              {site.location} — {site.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
