"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/content";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLElement>(null);
  const menuNav = [...nav, { label: "Inquire", href: "#inquire" }];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [lenis, open]);

  useEffect(() => {
    if (!open) return;

    // Keep the page behind the full-screen menu out of the tab order and
    // away from assistive technology while it is open.
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const focusable = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          "header a[href], header button:not([disabled]), #mobile-menu a[href]",
        ),
      ).filter((element) => element.offsetParent !== null);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const items = focusable();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(
      () => menuPanel.current?.focus({ preventScroll: true }),
      80,
    );

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    };
  }, [open]);

  const closeMenu = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open
            ? "border-b border-line bg-paper/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[74px] items-center justify-between gap-6 md:h-20">
          <a
            href="#top"
            className="group flex shrink-0 flex-col justify-center leading-none"
            aria-label={`${site.name} — back to top`}
          >
            <span className="font-display text-[1.32rem] tracking-[-0.035em] text-ink md:text-[1.45rem]">
              Vesper <span className="script text-clay">&amp;</span> Vine
            </span>
            <span className="mt-1.5 hidden text-[0.48rem] font-medium uppercase tracking-[0.34em] text-muted sm:block">
              Photography &amp; Film
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex xl:gap-10"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-line text-[0.66rem] font-medium uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
            <a
              href="#inquire"
              className="btn hidden min-h-10 px-5 text-[0.62rem] lg:inline-flex"
            >
              Inquire
            </a>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <span className="relative block h-3.5 w-6">
                <span
                  className={cn(
                    "absolute left-0 top-0 block h-px w-full bg-ink transition-transform duration-500",
                    open && "top-1/2 rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 block h-px w-full bg-ink transition-transform duration-500",
                    open && "bottom-auto top-1/2 -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col bg-paper text-ink lg:hidden"
        >
          <div className="shell flex flex-1 flex-col overflow-y-auto pb-10 pt-[108px]">
            <nav
              ref={menuPanel}
              tabIndex={-1}
              aria-label="Mobile"
              className="border-t border-line outline-none"
            >
              {menuNav.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="menu-item flex items-baseline justify-between border-b border-line py-5"
                  style={{ animationDelay: `${60 + index * 55}ms` }}
                >
                  <span className="font-display text-[clamp(2.2rem,9vw,3.4rem)] font-light leading-none tracking-[-0.035em]">
                    {item.label}
                  </span>
                  <span className="text-[0.6rem] tracking-[0.22em] text-muted">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div
              className="menu-item mt-auto space-y-1 pt-10"
              style={{ animationDelay: "320ms" }}
            >
              <p className="eyebrow mb-4 block">Begin a conversation</p>
              <a
                href={`mailto:${site.email}`}
                className="link-line inline-block text-[0.95rem] text-ink"
                onClick={closeMenu}
              >
                {site.email}
              </a>
              <p className="text-[0.78rem] text-muted">{site.location}</p>
              <p className="text-[0.78rem] text-muted">{site.availability}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
