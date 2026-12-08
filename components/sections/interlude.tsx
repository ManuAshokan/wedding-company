"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { interlude } from "@/lib/content";
import { TextReveal } from "@/components/ui/text-reveal";

export function Interlude() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".interlude-image",
        { yPercent: -5, scale: 1.1 },
        {
          yPercent: 5,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={section}
      aria-label="A moment from the archive"
      className="relative isolate h-[62svh] min-h-[420px] overflow-hidden bg-night text-night-ink md:h-[76svh]"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={interlude.image}
          alt={interlude.alt}
          fill
          placeholder="blur"
          sizes="100vw"
          className="interlude-image object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,5,0.35),rgba(12,8,5,0.1)_35%,rgba(12,8,5,0.78))]" />
      </div>

      <div className="shell flex h-full flex-col justify-end pb-10 md:pb-14">
        <p className="mb-8 text-[0.56rem] font-medium uppercase tracking-[0.3em] text-[#f0e4d2]/70">
          From the archive — {interlude.caption}
        </p>
        <TextReveal
          as="blockquote"
          split="words"
          stagger={0.06}
          className="max-w-[16ch] font-display text-[clamp(2.2rem,6.4vw,6.2rem)] font-light leading-[0.98] tracking-[-0.04em] text-[#f8f0e3]"
        >
          “{interlude.quote}”
        </TextReveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
    </section>
  );
}
