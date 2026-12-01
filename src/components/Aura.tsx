import { useMemo } from "react";

/* ---------------------------------------------------------------
   Aura — rendered once, behind the whole page.

   The sunset wash and the twinkling dots sit in the top band of
   the page (the Home hero only). The falling stars travel the
   full height of the page: they set off in the hero and finish
   at the very bottom, in Contact.

   Purely decorative: it ignores the mouse and never covers text.

   mode="pass"  stars fall past the bottom of the page and vanish
   mode="land"  stars bounce off the bottom 1-3 times, then vanish
---------------------------------------------------------------- */

type AuraProps = {
  mode?: "pass" | "land";
};

/* Random number range */
const rand = (min: number, max: number) => min + Math.random() * (max - min);

const TWINKLE_COUNT = 24;
const FALLING_COUNT = 4;

export default function Aura({ mode = "pass" }: AuraProps) {
  const twinkles = useMemo(
    () =>
      Array.from({ length: TWINKLE_COUNT }, () => ({
        left: rand(2, 98),          // % across the sunset
        top: rand(3, 40),           // % down the sunset band
        size: rand(1.5, 3),         // px
        duration: rand(2.4, 6.5),   // s, its own twinkle speed
        delay: rand(0, 6),          // s, so they're out of step
      })),
    []
  );

  const falling = useMemo(() => {
    const picks = [...twinkles.keys()]
      .sort(() => rand(-0.5, 0.5))
      .slice(0, FALLING_COUNT);

    return picks.map((index) => {
      const from = twinkles[index];
      return {
        left: from.left,
        start: `${(from.top * 33) / 100}vh`,
        size: from.size,                 // px, matches its twinkle
        /* One trip from the hero down to Contact takes half of a
           cycle, so a shorter cycle is also a quicker fall. */
        cycle: rand(12, 18),             // s between one fall and the next
        delay: -rand(0, 18),             // negative = start mid-cycle
        bounces: Math.ceil(rand(0, 3)),  // 1-3, only used in "land"
      };
    });
  }, [twinkles]);

  return (
    <div className="aura" aria-hidden="true">
      {/* Three aurora layers. Each is built from the same three
          colours, but every colour has its own wavy edge and every
          layer drifts at its own rate — so the waves where the
          colours meet keep sliding over one another. */}
      <AuraWave className="aura__wave aura__wave--back" variant="back" />
      <AuraWave className="aura__wave aura__wave--mid" variant="mid" />
      <AuraWave className="aura__wave aura__wave--front" variant="front" />

      {/* Opalescent sheen that drifts sideways over the sunset. */}
      <div className="aura__sheen" />

      {/* Still, twinkling dots, inside the sunset band at the top. */}
      <div className="aura__stars">
        {twinkles.map((s, i) => (
          <span
            key={i}
            className="aura__star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Four rare falling stars. Each breaks away from one of the
          twinkles above and crosses the whole page on its own
          cycle, so sightings are irregular. */}
      {falling.map((s, i) => (
        <span
          key={i}
          className={
            mode === "land"
              ? `aura__fall aura__fall--land-${s.bounces}`
              : "aura__fall aura__fall--pass"
          }
          style={{
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.cycle}s`,
            animationDelay: `${s.delay}s`,
            ["--fall-start" as string]: s.start,
          }}
        />
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------
   One aurora band.

   Three colours only — peach, cream, pink — but each gets its OWN
   wavy-bottomed shape rather than sharing one straight gradient.
   The shapes are stacked peach over cream over pink, and each fades
   out towards its own wavy lower edge, so the place where two
   colours meet IS a wave, not a flat line. The pink shape reaches
   deepest, so the end of the aura is a wave too.

   Each variant uses a different set of crests, so when the three
   layers drift over one another the waves never line up.
---------------------------------------------------------------- */
const PEACH = "#F2B08C";
const CREAM = "#F4DABB";
const PINK = "#ECB8C4";

/* Uneven crests: irregular spacing, differing depths. Per variant,
   the peach edge sits highest, the cream edge below it, and the pink
   edge lowest — the end of the aura. */
const BANDS = {
  back: {
    peach:
      "M0,0 H1440 V214 C1330,268 1246,182 1136,232 C1010,290 938,186 816,238 C700,288 626,196 508,250 C402,298 312,204 196,244 C118,270 62,226 0,250 Z",
    cream:
      "M0,0 H1440 V318 C1352,376 1238,296 1130,348 C1016,402 930,312 812,356 C702,398 616,318 496,364 C390,404 296,320 184,358 C104,386 58,338 0,360 Z",
    pink:
      "M0,0 H1440 V392 C1372,470 1300,402 1214,452 C1104,516 1032,374 902,428 C784,478 702,392 604,462 C498,538 404,404 282,448 C176,486 92,432 0,474 Z",
  },
  mid: {
    peach:
      "M0,0 H1440 V246 C1358,198 1270,268 1164,240 C1048,210 986,282 866,254 C756,228 684,294 566,262 C456,232 360,290 240,258 C150,234 70,272 0,240 Z",
    cream:
      "M0,0 H1440 V350 C1340,404 1256,322 1148,370 C1030,422 950,336 828,382 C718,424 640,344 520,390 C416,430 320,348 208,388 C124,418 60,366 0,392 Z",
    pink:
      "M0,0 H1440 V436 C1356,490 1248,404 1146,466 C1038,532 962,418 848,460 C740,500 666,436 548,478 C436,518 342,418 216,462 C122,494 64,446 0,430 Z",
  },
  front: {
    peach:
      "M0,0 H1440 V228 C1302,272 1224,196 1108,244 C996,290 918,208 798,252 C686,292 600,214 486,258 C378,300 288,222 172,256 C98,278 54,240 0,262 Z",
    cream:
      "M0,0 H1440 V338 C1316,286 1230,366 1112,330 C990,292 918,374 796,338 C688,306 606,380 488,344 C380,312 284,378 170,344 C96,322 56,352 0,330 Z",
    pink:
      "M0,0 H1440 V462 C1338,384 1292,476 1178,440 C1046,398 1006,498 876,452 C772,415 690,502 562,448 C452,402 376,470 248,428 C150,396 78,452 0,398 Z",
  },
};

function AuraWave({
  className,
  variant,
}: {
  className: string;
  variant: "back" | "mid" | "front";
}) {
  const bands = BANDS[variant];

  /* Each band holds its colour down most of its height, then
     dissolves over the last stretch. That dissolve is what lets the
     colour underneath come up through the wavy edge, so the meeting
     of two colours is a soft wave rather than a hard outline. */
  const fade = (id: string, color: string, solidTo: string) => (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={color} stopOpacity="1" />
      <stop offset={solidTo} stopColor={color} stopOpacity="1" />
      <stop offset="100%" stopColor={color} stopOpacity="0" />
    </linearGradient>
  );

  return (
    <svg className={className} viewBox="0 0 1440 500" preserveAspectRatio="none" focusable="false">
      <defs>
        {fade(`aura-pink-${variant}`, PINK, "58%")}
        {fade(`aura-cream-${variant}`, CREAM, "52%")}
        {fade(`aura-peach-${variant}`, PEACH, "46%")}
      </defs>

      {/* deepest first: the pink edge is the end of the aura */}
      <path d={bands.pink} fill={`url(#aura-pink-${variant})`} />
      {/* cream over it — their wavy edges are where the two colours meet */}
      <path d={bands.cream} fill={`url(#aura-cream-${variant})`} />
      {/* peach on top, meeting the cream along its own wave */}
      <path d={bands.peach} fill={`url(#aura-peach-${variant})`} />
    </svg>
  );
}
