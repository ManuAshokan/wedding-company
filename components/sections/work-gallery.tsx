"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { works } from "@/lib/content";
import { SectionLabel } from "@/components/ui/section-label";
import { Modal } from "@/components/ui/modal";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Close,
} from "@/components/ui/icons";

export function WorkGallery() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const sectionElement = section.current;
    const viewportElement = viewport.current;
    const trackElement = track.current;
    if (!sectionElement || !viewportElement || !trackElement) return;

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.registerPlugin(ScrollTrigger);

        const distance = () =>
          Math.max(0, trackElement.scrollWidth - viewportElement.clientWidth);

        gsap.to(trackElement, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionElement,
            start: "top top",
            end: () => `+=${distance() + 160}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress.current) {
                progress.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });
      },
    );

    return () => media.revert();
  }, []);

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActive((current) =>
          current === null ? current : (current + 1) % works.length,
        );
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActive((current) =>
          current === null
            ? current
            : (current - 1 + works.length) % works.length,
        );
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active]);

  const current = active === null ? null : works[active];

  return (
    <section
      ref={section}
      id="work"
      className="relative flex flex-col justify-center overflow-hidden border-t border-line py-20 md:py-28 lg:h-[100svh] lg:py-0 lg:pt-20"
    >
      <div className="shell flex flex-wrap items-end justify-between gap-8">
        <div>
          <SectionLabel index="02">Selected work</SectionLabel>
          <h2 className="mt-5 max-w-[13ch] font-display text-[clamp(2.6rem,4.4vw,4.2rem)] font-light leading-[0.98] tracking-[-0.04em] text-ink md:mt-6">
            Days we still think about.
          </h2>
        </div>
        <div className="max-w-[31ch] md:text-right">
          <p className="text-[0.86rem] leading-[1.75] text-ink-soft">
            A small selection of recent celebrations — quiet, unhurried, and
            photographed from the inside.
          </p>
          <p className="mt-5 text-[0.58rem] uppercase tracking-[0.22em] text-muted">
            {String(works.length).padStart(2, "0")} stories — 2023 / 2026
          </p>
        </div>
      </div>

      <div className="mt-10 lg:mt-8">
        <div ref={viewport} className="gallery-viewport">
          <div
            ref={track}
            className="flex w-max items-start gap-5 pr-6 md:gap-7 lg:pl-[clamp(1.25rem,4vw,4rem)] lg:pr-[clamp(4rem,10vw,10rem)]"
          >
            {works.map((work, index) => {
              const ratio = work.image.width / work.image.height;

              return (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`View ${work.title} at ${work.venue}`}
                  className="work-card group relative flex shrink-0 flex-col text-left"
                  style={
                    {
                      "--ratio": ratio,
                    } as CSSProperties
                  }
                >
                  <div className="media-zoom relative min-h-0 w-full flex-1 overflow-hidden bg-surface">
                    <Image
                      src={work.image}
                      alt={work.alt}
                      fill
                      placeholder="blur"
                      sizes="(max-width: 1023px) 82vw, 36vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(18,12,8,0.22))] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f7efe3] text-[#1c1814] opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ArrowUpRight />
                    </span>
                  </div>

                  <span className="mt-4 flex items-baseline justify-between gap-5 border-b border-line pb-3">
                    <span className="min-w-0">
                      <span className="block font-display text-[1.15rem] font-light leading-snug tracking-[-0.02em] text-ink">
                        {work.title}
                      </span>
                      <span className="mt-1 block truncate text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                        {work.venue} — {work.year}
                      </span>
                    </span>
                    <span className="shrink-0 text-[0.56rem] tracking-[0.2em] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-7 hidden items-center gap-5 lg:flex">
        <span className="shell flex w-full items-center gap-5">
          <span className="shrink-0 text-[0.56rem] uppercase tracking-[0.22em] text-muted">
            Scroll to explore
          </span>
          <span className="relative h-px min-w-0 flex-1 bg-line">
            <span
              ref={progress}
              className="absolute inset-0 origin-left bg-ink"
              style={{ transform: "scaleX(0)" }}
            />
          </span>
          <span className="shrink-0 text-[0.56rem] tracking-[0.22em] text-muted">
            01 — {String(works.length).padStart(2, "0")}
          </span>
        </span>
      </div>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        className="dialog-night"
        label={
          current
            ? `${current.title} — ${current.venue}, ${current.location}`
            : "Selected work"
        }
      >
        {current && active !== null ? (
          <div className="relative flex w-full items-center justify-center">
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-0 top-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#f4ecdd] transition-colors hover:border-white/70 hover:bg-white hover:text-[#14100d]"
              aria-label="Close gallery"
            >
              <Close />
            </button>

            <div className="grid w-full max-w-[1380px] gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center lg:gap-12">
              <div className="relative flex min-h-0 items-center justify-center">
                <Image
                  src={current.image}
                  alt={current.alt}
                  width={current.image.width}
                  height={current.image.height}
                  placeholder="blur"
                  sizes="(max-width: 1023px) 92vw, 70vw"
                  className="max-h-[64svh] w-auto max-w-full object-contain lg:max-h-[78svh]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActive(
                      (active - 1 + works.length) % works.length,
                    )
                  }
                  className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#f7efe3]/90 text-[#1c1814] transition-colors hover:bg-[#f7efe3] lg:-left-4"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((active + 1) % works.length)}
                  className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#f7efe3]/90 text-[#1c1814] transition-colors hover:bg-[#f7efe3] lg:-right-4"
                  aria-label="Next photograph"
                >
                  <ChevronRight />
                </button>
              </div>

              <div className="mx-auto w-full max-w-[420px] lg:mx-0">
                <p className="text-[0.56rem] uppercase tracking-[0.24em] text-[#b9ab99]">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(works.length).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.9rem,3vw,2.8rem)] font-light leading-[1.05] tracking-[-0.03em] text-[#f4ecdd]">
                  {current.title}
                </h3>
                <p className="mt-3 text-[0.62rem] uppercase tracking-[0.2em] text-[#b9ab99]">
                  {current.venue} — {current.location} · {current.year}
                </p>
                <p className="mt-6 max-w-[34ch] text-[0.88rem] leading-[1.75] text-[#cfc2b1]">
                  {current.note}
                </p>
                <p className="mt-8 border-t border-white/15 pt-4 text-[0.6rem] uppercase tracking-[0.2em] text-[#9d8f7d]">
                  Use the arrows or arrow keys to move through the archive
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
