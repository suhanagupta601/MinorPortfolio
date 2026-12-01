import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SKILL_ROWS } from "../data/skills";

const ROW_STEP = 0.35; 
const SPEED = 230;
const MIN_RIDE = 3.5;
const MAX_RIDE = 13;
const SAMPLES = 36;
const EPS = 0.01;
function pace(u: number) {
  const IN = 0.08;
  const OUT = 0.86;
  const smooth = (r: number) => r * r * (3 - 2 * r);
  if (u < IN) return smooth(u / IN);
  if (u > OUT) return 1 - smooth((u - OUT) / (1 - OUT));
  return 1;
}

function rideCurve(length: number) {
  const step = 1 / SAMPLES;
  const speeds = Array.from({ length: SAMPLES + 1 }, (_, i) => pace(i * step));
  const run = [0];
  for (let i = 1; i <= SAMPLES; i += 1) {
    run.push(run[i - 1] + ((speeds[i - 1] + speeds[i]) / 2) * step);
  }
  const whole = run[SAMPLES];
  return run.map((d) => (length * d) / whole);
}

function timeOf(curve: number[], gone: number) {
  for (let i = 1; i < curve.length; i += 1) {
    if (curve[i] >= gone) {
      const span = curve[i] - curve[i - 1] || 1;
      return (i - 1 + (gone - curve[i - 1]) / span) / SAMPLES;
    }
  }
  return 1;
}

const round = (n: number) => Math.round(n * 100) / 100;

type Spot = { left: number; top: number };

type RowPlan = {
  ride: number; // seconds
  height: number; // how tall the row ends up
  spots: Spot[]; // where each word comes to rest
  names: string[]; // one set of keyframes per word
  css: string;
};

const SIGNATURE = SKILL_ROWS.map((row) => row.items.join("\u0000")).join("\u0001");

const EMPTY: RowPlan = {
  ride: 5,
  height: 0,
  spots: [],
  names: [],
  css: "",
};

export default function Skills() {
  const block = useRef<HTMLDivElement>(null);
  const lists = useRef<(HTMLUListElement | null)[]>([]);
  const gen = useRef(0);
  const over = useRef(6000);

  const [owed] = useState(
    () =>
      typeof matchMedia !== "function" ||
      !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [plans, setPlans] = useState<RowPlan[]>(() => SKILL_ROWS.map(() => EMPTY));

  useLayoutEffect(() => {
    const measure = () => {
      const tick = gen.current++;
      let last = 0;

      const next = SKILL_ROWS.map((row, i) => {
        const list = lists.current[i];
        const clip = list?.parentElement;
        if (!list || !clip) return EMPTY;

        const items = Array.from(list.children) as HTMLElement[];
        const boxes = items.map((el) => el.getBoundingClientRect());
        const width = clip.getBoundingClientRect().width;
        if (!items.length || !width) return EMPTY;

        const style = getComputedStyle(list);
        const gap = parseFloat(style.columnGap) || 24;
        const leading = parseFloat(style.rowGap) || 6;
        const tall = boxes[0].height;

        const mirrored = row.from === "left";
        const order = items.map((_, j) => ({ j, w: boxes[j].width }));
        if (mirrored) order.reverse();

        type Word = (typeof order)[number];
        const lines: Word[][] = [];
        let line: Word[] = [];
        let filled = 0;
        for (let k = order.length - 1; k >= 0; k -= 1) {
          const word = order[k];
          const add = (line.length ? gap : 0) + word.w;
          if (line.length && filled + add > width) {
            lines.push(line);
            line = [];
            filled = 0;
          }
          line.push(word);
          filled += line.length > 1 ? gap + word.w : word.w;
        }
        lines.push(line);

        const place = new Map<number, { x: number; line: number; w: number }>();
        lines.forEach((words, k) => {
          const across = k % 2 === 0 ? [...words].reverse() : words;
          const run = across.reduce((sum, word) => sum + word.w + gap, -gap);
          let x = mirrored ? width - run : 0;
          across.forEach((word) => {
            place.set(word.j, { x, line: k, w: word.w });
            x += word.w + gap;
          });
        });

        const bend = Math.max(...order.map((o) => o.w)) + 8;
        const span = width + bend;

        const path = (x: number, k: number, w: number) =>
          k % 2 === 0 ? k * span + (width - x - w) : k * span + x;

        const nose = order[0];
        const nosed = place.get(nose.j)!;
        const length = path(nosed.x, nosed.line, nosed.w) + nose.w;
        const ride = Math.min(MAX_RIDE, Math.max(MIN_RIDE, length / SPEED));
        const curve = rideCurve(length);

        const spots: Spot[] = [];
        let css = "";
        const names: string[] = [];

        order.forEach(({ j, w }) => {
          const home = place.get(j)!;
          const rest = path(home.x, home.line, w);
          const screen = (x: number) => (mirrored ? width - x - w : x);
          const y = (k: number) => k * (tall + leading);

          spots[j] = { left: screen(home.x), top: y(home.line) };

          const frame = (u: number, gone: number, forced?: number) => {
            const p = rest - length + gone;
            const k =
              forced ??
              Math.min(lines.length - 1, Math.max(0, Math.floor((p + w) / span)));
            const lead = p + w - k * span;
            const x = k % 2 === 0 ? width - lead : lead - w;
            return [
              round(Math.min(Math.max(u, 0), 1) * 100),
              `translate(${round(screen(x) - spots[j].left)}px, ${round(
                y(k) - y(home.line)
              )}px)`,
            ] as const;
          };

          const steps: (readonly [number, string])[] = curve.map((gone, k) =>
            frame(k / SAMPLES, gone)
          );

          for (let k = 1; k < lines.length; k += 1) {
            const gone = k * span - w - rest + length;
            if (gone <= 0 || gone >= length) continue;
            const u = timeOf(curve, gone);
            steps.push(frame(u, gone, k - 1));
            steps.push(frame(u + EPS / 100, gone, k));
          }

          steps.sort((a, b) => a[0] - b[0]);

          const name = `skills-ride-${i}-${j}-${tick}`;
          css +=
            `@keyframes ${name}{` +
            steps.map(([at, t]) => `${at}%{transform:${t}}`).join("") +
            `}`;
          names[j] = name;
        });

        last = Math.max(last, 0.2 + i * ROW_STEP + ride);
        return {
          ride,
          height: lines.length * tall + (lines.length - 1) * leading,
          spots,
          names,
          css,
        };
      });

      over.current = last * 1000 + 100;
      setPlans(next);
    };

    measure();

    let live = true;
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    fonts?.ready
      .then(() => {
        if (live) measure();
      })
      .catch(() => {});

    window.addEventListener("resize", measure);
    return () => {
      live = false;
      window.removeEventListener("resize", measure);
    };
  }, [SIGNATURE]);

  useEffect(() => {
    const el = block.current;
    if (!owed || !el) return;

    let timer = 0;
    const start = () => {
      setPlaying(true);
      timer = window.setTimeout(() => setDone(true), over.current);
    };

    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => window.clearTimeout(timer);
    }

    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        watcher.disconnect();
        start();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 }
    );

    watcher.observe(el);
    return () => {
      watcher.disconnect();
      window.clearTimeout(timer);
    };
  }, [owed]);

  const running = owed && !done;

  return (
    <section id="skills" className="page">
      <h2 className="page__title">Skills</h2>

      {running && <style>{plans.map((p) => p.css).join("")}</style>}

      <div
        ref={block}
        className={`skills${running && !playing ? " skills--armed" : ""}${
          running && playing ? " skills--crawl" : ""
        }`}
      >
        {SKILL_ROWS.map((row, i) => {
          const plan = plans[i] ?? EMPTY;
          const placed =
            plan.spots.length === row.items.length &&
            plan.spots.every(Boolean);

          return (
            <div
              key={row.label}
              className={`skills__row skills__row--${row.from}`}
              style={{
                // 0.2s, 0.55s, 0.9s each row starts a beat after the one above
                ["--delay" as string]: `${0.2 + i * ROW_STEP}s`,
                ["--dur" as string]: `${plan.ride}s`,
              }}
            >
              <span className="skills__label">{row.label}</span>

              <div className="skills__clip">
                <ul
                  className={`skills__list${placed ? " skills__list--placed" : ""}`}
                  style={placed ? { height: plan.height } : undefined}
                  ref={(el) => {
                    lists.current[i] = el;
                  }}
                >
                  {row.items.map((item, j) => {
                    const spot = plan.spots[j];
                    return (
                      <li
                        key={`${item}-${j}`}
                        className="skills__item"
                        style={{
                          ...(spot ? { left: spot.left, top: spot.top } : null),
                          ["--kf" as string]: plan.names[j] ?? "none",
                        }}
                      >
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
