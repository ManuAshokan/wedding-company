import { testimonials } from "@/lib/content";
import { SectionLabel } from "@/components/ui/section-label";
import { TextReveal } from "@/components/ui/text-reveal";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <section className="relative overflow-hidden bg-surface py-24 md:py-32">
      <div className="shell">
        <SectionLabel index="05">In their words</SectionLabel>

        <div className="mt-10 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-14 select-none font-display text-[9rem] leading-none text-clay/20 md:-top-20 md:text-[12rem]"
            >
              “
            </span>
            <TextReveal
              as="blockquote"
              split="words"
              stagger={0.04}
              className="relative max-w-[20ch] font-display text-[clamp(1.9rem,4.2vw,3.8rem)] font-light leading-[1.12] tracking-[-0.03em] text-ink"
            >
              “{featured.quote}”
            </TextReveal>
            <Reveal className="mt-8 flex items-center gap-4" delay={0.1}>
              <span className="h-px w-10 bg-clay/50" />
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                {featured.name}
                <span className="mx-2 text-clay">/</span>
                {featured.context}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-10 border-t border-line pt-8">
              {rest.map((testimonial) => (
                <Reveal key={testimonial.name}>
                  <blockquote className="text-[1.05rem] leading-[1.7] text-ink-soft">
                    “{testimonial.quote}”
                  </blockquote>
                  <p className="mt-4 text-[0.58rem] uppercase tracking-[0.2em] text-muted">
                    {testimonial.name}
                    <span className="mx-2 text-clay">/</span>
                    {testimonial.context}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 border-t border-line pt-6">
              <p className="max-w-[26ch] text-[0.78rem] leading-[1.7] text-muted">
                Full galleries and film references are shared on request, with
                the couple&apos;s blessing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
