"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { hero, site } from "@/lib/content";
import { HeroLightMount } from "@/components/webgl/hero-light-mount";
import { Magnetic } from "@/components/ui/magnetic";
import { ArrowDown } from "@/components/ui/icons";

const marqueeWords = [
  "Editorial",
  "Documentary",
  "Super 8",
  "Digital",
  "Destination",
  "Unhurried",
];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={hidden || undefined}
    >
      {marqueeWords.map((word) => (
        <span key={word} className="flex items-center gap-8">
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.26em] text-muted">
            {word}
          </span>
          <span className="h-1 w-1 rounded-full bg-clay/70" />
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);

      if (reduced) {
        gsap.set(".hero-line", { yPercent: 0, rotate: 0 });
        gsap.set(".hero-media-inner", { clipPath: "inset(0% 0 0 0)" });
        gsap.set(".hero-fade", { opacity: 1, y: 0 });
        return;
      }

      const timeline = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      gsap.set(".hero-line", { yPercent: 118, rotate: 2.5 });
      gsap.set(".hero-media-inner", { clipPath: "inset(100% 0 0 0)" });
      gsap.set(".hero-fade", { opacity: 0, y: 16 });

      timeline
        .to(".hero-line", {
          yPercent: 0,
          rotate: 0,
          duration: 1.2,
          stagger: 0.085,
        })
        .to(
          ".hero-media-inner",
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.5,
            ease: "power3.inOut",
          },
          0.18,
        )
        .to(
          ".hero-fade",
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.07,
          },
          0.62,
        );

      gsap.to(".hero-image", {
        yPercent: 7,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // A restrained pointer tilt gives the photograph a sense of depth.
      const frame = media.current;
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      if (!frame || !finePointer) return;

      const rotateX = gsap.quickTo(frame, "rotateX", {
        duration: 1,
        ease: "power3.out",
      });
      const rotateY = gsap.quickTo(frame, "rotateY", {
        duration: 1,
        ease: "power3.out",
      });

      gsap.set(frame, { transformPerspective: 1200 });

      const onMove = (event: PointerEvent) => {
        const rect = frame.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        rotateX(y * -2.4);
        rotateY(x * 2.4);
      };

      const onLeave = () => {
        rotateX(0);
        rotateY(0);
      };

      frame.addEventListener("pointermove", onMove);
      frame.addEventListener("pointerleave", onLeave);

      return () => {
        frame.removeEventListener("pointermove", onMove);
        frame.removeEventListener("pointerleave", onLeave);
      };
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={section}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-5 pt-[96px] md:pt-[112px]"
    >
      <div className="shell flex flex-1 flex-col justify-center">
        <div className="grid grid-cols-12 items-end gap-x-4 lg:gap-x-6">
          <div className="col-span-12 lg:col-span-7 lg:pb-6">
            <p className="hero-eyebrow hero-fade eyebrow">
              <span className="inline-block h-1 w-1 rounded-full bg-clay" />
              {hero.eyebrow}
            </p>

            <h1 className="hero-title mt-6 text-ink md:mt-8">
              {hero.headline.map((line, index) => (
                <span key={line} className="line-mask">
                  <span className="hero-line">
                    {index === hero.italicLine ? (
                      <em className="script font-light text-clay">{line}</em>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </h1>

            <div className="mt-9 grid gap-7 md:mt-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end lg:max-w-[42rem]">
              <p className="hero-fade max-w-[36ch] text-[0.95rem] leading-[1.7] text-ink-soft">
                {hero.intro}
              </p>
              <div className="hero-fade flex flex-col items-start gap-4 sm:items-end">
                <Magnetic>
                  <a href={hero.primaryCta.href} className="btn btn-filled">
                    {hero.primaryCta.label}
                    <ArrowDown />
                  </a>
                </Magnetic>
                <a
                  href={hero.secondaryCta.href}
                  className="link-line text-[0.66rem] font-medium uppercase tracking-[0.18em] text-ink-soft transition-colors hover:text-ink"
                >
                  {hero.secondaryCta.label}
                </a>
              </div>
            </div>
          </div>

          <div className="col-span-12 mt-12 lg:col-span-5 lg:mt-0">
            <figure className="relative w-full lg:ml-auto lg:max-w-[440px] xl:max-w-[480px]">
              <div
                ref={media}
                className="hero-media-frame relative h-[58svh] min-h-[360px] w-full [transform-style:preserve-3d] lg:h-[min(58vh,600px)]"
              >
                <div className="hero-media-inner relative h-full w-full overflow-hidden bg-surface">
                  <Image
                    src={hero.image}
                    alt={hero.alt}
                    fill
                    priority
                    placeholder="blur"
                    sizes="(max-width: 1023px) 92vw, 38vw"
                    className="hero-image object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(27,18,10,0.08),transparent_32%,transparent_68%,rgba(27,18,10,0.45))]" />
                  <HeroLightMount />
                  <p className="vertical-label absolute right-4 top-5 text-[0.55rem] font-medium uppercase tracking-[0.3em] text-[#f8f0e3]/85">
                    Selected frames — 2024 / 2026
                  </p>
                  <p className="absolute bottom-4 left-4 text-[0.58rem] font-medium uppercase tracking-[0.26em] text-[#f8f0e3]/85">
                    {site.location}
                  </p>
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[0.58rem] uppercase tracking-[0.22em] text-muted">
                <span>No. 001 — Coastal vows</span>
                <span>35mm</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="hero-fade mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 md:mt-12 md:grid-cols-4">
          {hero.meta.map((item) => (
            <div key={item.label}>
              <p className="text-[0.56rem] font-medium uppercase tracking-[0.24em] text-muted">
                {item.label}
              </p>
              <p className="mt-1.5 text-[0.8rem] text-ink-soft">{item.value}</p>
            </div>
          ))}
          <a
            href="#manifesto"
            className="group flex items-center justify-between gap-4 text-[0.56rem] font-medium uppercase tracking-[0.24em] text-muted transition-colors hover:text-ink md:justify-end"
          >
            Scroll to begin
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-transform duration-500 group-hover:translate-y-1">
              <ArrowDown />
            </span>
          </a>
        </div>
      </div>

      <div className="mt-6 overflow-hidden border-y border-line py-3.5">
        <p className="sr-only">
          Editorial, documentary, Super 8 and digital wedding photography and
          film, worldwide.
        </p>
        <div className="marquee-track" aria-hidden="true">
          <MarqueeRow />
          <MarqueeRow hidden />
        </div>
      </div>
    </section>
  );
}
