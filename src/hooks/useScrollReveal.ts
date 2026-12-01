import { useEffect } from "react";

// every section in <main> but Contact
const SELECTOR = "main > *:not(#contact)";
const SHIFT = 30; // px it drifts before settling

export default function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    sections.forEach((el) => el.classList.add("reveal"));

    const revealer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("reveal--in");
        }
      },
      { rootMargin: "-25% 0px -25% 0px" }
    );

    const resetter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const fromAbove = entry.boundingClientRect.top < 0;
          el.style.setProperty("--reveal-shift", `${fromAbove ? -SHIFT : SHIFT}px`);
          el.classList.remove("reveal--in");
        }
      },
      { rootMargin: "0px" }
    );

    sections.forEach((el) => {
      revealer.observe(el);
      resetter.observe(el);
    });

    return () => {
      revealer.disconnect();
      resetter.disconnect();
      sections.forEach((el) => {
        el.classList.remove("reveal", "reveal--in");
        el.style.removeProperty("--reveal-shift");
      });
    };
  }, []);
}
