"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

function ScrollSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    gsap.registerPlugin(ScrollTrigger);

    const onScroll = () => ScrollTrigger.update();
    const refresh = () => ScrollTrigger.refresh();

    lenis.on("scroll", onScroll);
    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh);

    return () => {
      lenis.off("scroll", onScroll);
      window.removeEventListener("load", refresh);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();

  const options = useMemo(
    () => ({
      lerp: reduced ? 1 : 0.085,
      smoothWheel: !reduced,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.35,
      anchors: { offset: -84 },
      allowNestedScroll: true,
      autoRaf: true,
    }),
    [reduced],
  );

  return (
    <ReactLenis root options={options}>
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}
