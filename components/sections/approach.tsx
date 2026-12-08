"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { approach } from "@/lib/content";
import { SectionLabel } from "@/components/ui/section-label";

export function Approach() {
  const [active, setActive] = useState(0);
  const chapterRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const triggers = approach.chapters.flatMap((_, index) => {
      const element = chapterRefs.current[index];
      if (!element) return [];
      return [
        ScrollTrigger.create({
          trigger: element,
          start: "top 62%",
          end: "bottom 45%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        }),
      ];
    });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section id="approach" className="relative py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="04">How we work</SectionLabel>
          </div>
          <div className="lg:col-span-6">
            <h2 className="section-title text-ink">
              {approach.title[0]}
              <br />
              <em className="script text-clay">{approach.title[1]}</em>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:pt-2">
            <p className="max-w-[30ch] text-[0.84rem] leading-[1.8] text-muted">
              {approach.intro}
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                {approach.chapters.map((chapter, index) => (
                  <Image
                    key={chapter.number}
                    src={chapter.image}
                    alt={chapter.alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1023px) 92vw, 40vw"
                    data-active={active === index}
                    className="approach-image object-cover"
                  />
                ))}
                <span className="absolute left-5 top-5 text-[0.58rem] uppercase tracking-[0.24em] text-[#f8f0e3]/85">
                  Chapter 0{active + 1}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-[0.56rem] uppercase tracking-[0.22em] text-muted">
                <span>{approach.chapters[active].title}</span>
                <span>0{active + 1} / 0{approach.chapters.length}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {approach.chapters.map((chapter, index) => (
              <div
                key={chapter.number}
                ref={(element) => {
                  chapterRefs.current[index] = element;
                }}
                className="border-t border-line py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:py-12 lg:first:pt-12"
              >
                <p className="flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.24em] text-clay">
                  <span className="h-px w-8 bg-clay/40" />
                  {chapter.number}
                </p>
                <h3 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.6rem)] font-light leading-[1] tracking-[-0.035em] text-ink">
                  {chapter.title}
                </h3>
                <p className="mt-5 max-w-[46ch] text-[0.92rem] leading-[1.8] text-ink-soft">
                  {chapter.body}
                </p>

                <div className="mt-8 lg:hidden">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                    <Image
                      src={chapter.image}
                      alt={chapter.alt}
                      fill
                      placeholder="blur"
                      sizes="92vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-[0.56rem] uppercase tracking-[0.2em] text-muted">
                    Chapter 0{index + 1}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
