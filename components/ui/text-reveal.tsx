"use client";

import {
  createElement,
  useEffect,
  useId,
  type ElementType,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { cn } from "@/lib/utils";

type TextRevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  split?: "lines" | "words";
  delay?: number;
  duration?: number;
  stagger?: number;
  start?: string;
};

/**
 * Reveals server-rendered text line by line (or word by word) when it
 * enters the viewport. Falls back to static text for reduced motion and
 * reverts all SplitText markup on unmount.
 */
export function TextReveal({
  as = "p",
  children,
  className,
  split = "lines",
  delay = 0,
  duration = 1.05,
  stagger = 0.075,
  start = "top 84%",
}: TextRevealProps) {
  const id = useId();

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const splitter = SplitText.create(element, {
      type: split,
      mask: split,
      linesClass: "split-line",
      wordsClass: "split-word",
    });

    const targets = split === "words" ? splitter.words : splitter.lines;

    gsap.set(targets, {
      yPercent: split === "words" ? 60 : 110,
      opacity: 0,
    });

    const tween = gsap.to(targets, {
      yPercent: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease: "power4.out",
      scrollTrigger: {
        trigger: element,
        start,
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      splitter.revert();
    };
  }, [delay, duration, id, split, stagger, start]);

  return createElement(
    as,
    { id, className: cn(className) },
    children,
  );
}
