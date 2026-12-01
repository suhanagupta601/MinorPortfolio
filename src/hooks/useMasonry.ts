import { useLayoutEffect, type RefObject } from "react";

// Cards sit on a fine row grid; each one is told how many rows to span,
// so a short card lets the card under it ride up instead of leaving a gap.
const ROW = 8; // px — must match grid-auto-rows in the stylesheet

export default function useMasonry(
  grid: RefObject<HTMLElement | null>,
  signature: string
) {
  useLayoutEffect(() => {
    const el = grid.current;
    if (!el) return;

    const items = Array.from(el.children) as HTMLElement[];

    const pack = () => {
      // the gap between rows matches the one between columns
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      for (const item of items) {
        const tall = item.getBoundingClientRect().height;
        if (!tall) continue;
        item.style.gridRowEnd = `span ${Math.ceil((tall + gap) / ROW)}`;
      }
    };

    pack();

    // re-pack when a card reflows: window resize, late fonts, wrapped text
    const watcher = new ResizeObserver(pack);
    items.forEach((item) => watcher.observe(item));
    window.addEventListener("resize", pack);

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    fonts?.ready.then(pack).catch(() => {});

    return () => {
      watcher.disconnect();
      window.removeEventListener("resize", pack);
      items.forEach((item) => {
        item.style.removeProperty("grid-row-end");
      });
    };
  }, [grid, signature]);
}
