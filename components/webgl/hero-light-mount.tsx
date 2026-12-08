"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const HeroLight = dynamic(() => import("@/components/webgl/hero-light"), {
  ssr: false,
  loading: () => null,
});

/**
 * Loads the WebGL light leak after the page is interactive. The hero
 * reads perfectly without it, so slow devices and reduced-motion users
 * simply keep the static photographic treatment.
 */
export function HeroLightMount() {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const timeout = window.setTimeout(() => setReady(true), 420);
    return () => window.clearTimeout(timeout);
  }, [reduced]);

  if (reduced) {
    return <div aria-hidden="true" className="hero-light-fallback" />;
  }

  if (!ready) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mix-blend-screen"
    >
      <HeroLight />
    </div>
  );
}
