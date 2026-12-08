import { TextReveal } from "@/components/ui/text-reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { manifesto } from "@/lib/content";

export function Manifesto() {
  return (
    <section id="manifesto" className="relative py-24 md:py-36">
      <div className="shell">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-6">
          <div className="col-span-12 lg:col-span-3">
            <SectionLabel index="01">How we see it</SectionLabel>
            <p className="mt-8 hidden max-w-[22ch] text-[0.72rem] leading-relaxed text-muted lg:block">
              A quiet editorial practice shaped by film, patience, and the
              people in front of the lens.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <TextReveal
              as="h2"
              split="words"
              stagger={0.028}
              className="section-title max-w-[20ch] text-ink"
            >
              We make photographs the way memory feels —{" "}
              <em className="script text-clay">warm, imperfect,</em> and entirely
              your own.
            </TextReveal>

            <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="max-w-[54ch] text-[0.98rem] leading-[1.8] text-ink-soft">
                  {manifesto.body}
                </p>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <p className="border-l border-line pl-6 text-[0.82rem] leading-[1.8] text-muted">
                  {manifesto.aside}
                </p>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-line pt-6 md:mt-20">
              {manifesto.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-[clamp(1.8rem,3.2vw,2.9rem)] font-light leading-none tracking-[-0.03em] text-ink">
                    {stat.value}
                  </dd>
                  <p className="mt-3 text-[0.58rem] uppercase leading-relaxed tracking-[0.2em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
