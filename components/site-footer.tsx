import { footer, nav, site } from "@/lib/content";
import { ArrowUpRight, ArrowUp } from "@/components/ui/icons";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-night text-night-ink">
      <div className="shell relative z-10">
        <div className="flex flex-col gap-10 border-b border-night-ink/15 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div>
            <p className="eyebrow text-night-soft">Have a date in mind?</p>
            <p className="mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,6vw,5rem)] font-light leading-[0.95] tracking-[-0.04em] text-night-ink">
              Let&apos;s make something lasting.
            </p>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-4 self-start text-lg text-night-ink md:self-auto"
          >
            <span className="link-line">{site.email}</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-night-ink/25 transition-colors group-hover:border-night-ink/70 group-hover:bg-night-ink group-hover:text-night">
              <ArrowUpRight />
            </span>
          </a>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-[28ch] font-display text-xl font-light leading-snug text-night-ink/90">
              {footer.line}
            </p>
            <p className="mt-4 text-[0.78rem] text-night-soft">{footer.note}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
            <p className="eyebrow text-night-soft">Explore</p>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.82rem] text-night-ink/80 transition-colors hover:text-night-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#inquire"
                  className="text-[0.82rem] text-night-ink/80 transition-colors hover:text-night-ink"
                >
                  Inquire
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow text-night-soft">Studio</p>
            <ul className="mt-4 space-y-2 text-[0.82rem] text-night-ink/80">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-night-ink"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                  className="transition-colors hover:text-night-ink"
                >
                  {site.phone}
                </a>
              </li>
              <li>{site.location}</li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-night-ink/15 py-6 text-[0.66rem] uppercase tracking-[0.18em] text-night-soft">
          <p>
            © {site.copyrightYear} {site.name}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 transition-colors hover:text-night-ink"
          >
            Back to top
            <span className="transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp />
            </span>
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none px-[clamp(1.25rem,4vw,4rem)]"
      >
        <p className="-mb-[0.18em] whitespace-nowrap font-display text-[clamp(4rem,15.5vw,15rem)] font-light leading-[0.8] tracking-[-0.06em] text-night-ink/[0.07]">
          Vesper &amp; Vine
        </p>
      </div>
    </footer>
  );
}
