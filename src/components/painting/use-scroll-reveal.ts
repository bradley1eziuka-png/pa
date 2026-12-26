import { useEffect } from "react";

// Drives <Reveal> elements: see reveal.tsx for the behaviour contract.
const DURATION = 650; // keep in sync with styles.css
const VISIBLE_BEFORE = 0.88; // already within the top 88% of the viewport => leave as is

export function useScrollReveal() {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const timers = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const delay = parseInt(el.style.getPropertyValue("--reveal-delay")) || 0;
          el.classList.add("reveal-run");
          el.classList.remove("reveal-hidden");
          const t = window.setTimeout(
            () => {
              el.classList.remove("reveal-run");
              timers.delete(t);
            },
            DURATION + delay + 80,
          );
          timers.add(t);
        }
      },
      { threshold: 0.12 },
    );

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * VISIBLE_BEFORE) return;
      el.classList.add("reveal-hidden");
      io.observe(el);
    });

    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      // Leave nothing hidden if the page unmounts mid-way.
      document.querySelectorAll(".reveal-hidden, .reveal-run").forEach((el) => {
        el.classList.remove("reveal-hidden", "reveal-run");
      });
    };
  }, []);
}
