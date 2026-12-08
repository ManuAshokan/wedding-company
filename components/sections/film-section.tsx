"use client";

import Image from "next/image";
import { useState } from "react";

import { film, site } from "@/lib/content";
import { SectionLabel } from "@/components/ui/section-label";
import { Magnetic } from "@/components/ui/magnetic";
import { Modal } from "@/components/ui/modal";
import { Close, Play } from "@/components/ui/icons";

export function FilmSection() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="films"
      className="relative overflow-hidden border-y border-white/10 bg-night py-20 text-night-ink md:py-28"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-4">
            <SectionLabel index="03" tone="light">
              In motion
            </SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(3.1rem,6.4vw,6.4rem)] font-light leading-[0.92] tracking-[-0.05em] text-night-ink">
              In motion.
            </h2>
            <p className="mt-6 max-w-[34ch] text-[0.9rem] leading-[1.8] text-night-soft">
              {film.description}
            </p>

            <div className="mt-9 flex items-center gap-4 text-[0.56rem] uppercase tracking-[0.24em] text-night-soft">
              <span className="h-px w-10 bg-white/25" />
              {film.subtitle}
              <span className="text-white/25">/</span>
              {film.duration}
            </div>
          </div>

          <div className="lg:col-span-8">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group relative block w-full overflow-hidden text-left"
              aria-label={`Play ${film.title} — ${film.subtitle}`}
            >
              <div className="media-zoom relative aspect-[16/10] w-full overflow-hidden bg-[#241b14]">
                <Image
                  src={film.image}
                  alt={film.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 92vw, 62vw"
                  className="object-cover opacity-90 transition-opacity duration-700 group-hover:opacity-100"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,5,0.15),rgba(10,7,5,0.42))]" />

                <span className="absolute inset-0 flex items-center justify-center">
                  <Magnetic strength={0.32}>
                    <span className="flex h-[5.2rem] w-[5.2rem] items-center justify-center rounded-full bg-[#f7efe3] text-[#14100d] shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-105 md:h-24 md:w-24">
                      <Play className="ml-1 h-5 w-5 md:h-6 md:w-6" />
                    </span>
                  </Magnetic>
                </span>

                <span className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-[0.58rem] uppercase tracking-[0.22em] text-[#f3e9d9]">
                  <span>{film.title}</span>
                  <span className="text-[#f3e9d9]/70">{film.credit}</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        className="dialog-night"
        label={`${film.title} — ${film.subtitle}`}
      >
        <div className="relative mx-auto w-full max-w-[1180px]">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-[0.58rem] uppercase tracking-[0.22em] text-night-soft">
              {film.title} — {film.subtitle}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-night-ink transition-colors hover:bg-white hover:text-night"
              aria-label="Close film"
            >
              <Close />
            </button>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-black">
            {open && (
              <video
                src={film.src}
                poster={film.image.src}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full"
              >
                Your browser does not support embedded video. The film can be
                sent on request at {site.email}.
              </video>
            )}
          </div>

          <p className="mt-4 text-[0.62rem] uppercase tracking-[0.2em] text-night-soft">
            {film.credit}
          </p>
        </div>
      </Modal>
    </section>
  );
}
