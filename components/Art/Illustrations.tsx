/*
 * Illustrations for the Portal design. The idea comes from the logo: an object
 * rises out of a round hole and breaks the frame. We build that with a clipPath:
 * everything below the hole's *front* rim is hidden, then the front rim is drawn
 * again on top, so the object looks like it sits inside the hole.
 */

type SvgProps = { className?: string };

/** Vinyl record rising out of a portal, with "HOPE SO" on the front lip. */
export function HeroPortal({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 520 520" role="img" aria-label="Vinyl record rising out of a round hole">
      <defs>
        <clipPath id="portal-hero-clip">
          <ellipse cx="260" cy="368" rx="172" ry="64" />
          <rect x="0" y="0" width="520" height="368" />
        </clipPath>
      </defs>
      <path d="M262 24 C392 14 500 96 506 226 C512 356 446 490 296 504 C160 516 28 444 18 308 C8 176 100 34 262 24 Z" fill="#1B5E9C" />
      <ellipse cx="260" cy="368" rx="172" ry="64" fill="#092F52" />
      <ellipse cx="260" cy="368" rx="172" ry="64" fill="none" stroke="#FFFFFF" strokeWidth="9" />
      <g clipPath="url(#portal-hero-clip)">
        <circle cx="260" cy="300" r="152" fill="#0F4B81" stroke="#FFFFFF" strokeWidth="8" />
        <circle cx="260" cy="300" r="124" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeOpacity=".7" strokeDasharray="90 20 40 16" />
        <circle cx="260" cy="300" r="100" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeOpacity=".7" strokeDasharray="50 18 80 12" />
        <circle cx="260" cy="300" r="58" fill="#FFFFFF" />
        {/* red spindle dot: one of the few red accents */}
        <circle cx="260" cy="300" r="11" fill="#E5392B" />
      </g>
      <path d="M88 368 A172 64 0 0 0 432 368" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      <text
        x="260"
        y="408"
        textAnchor="middle"
        fontFamily="var(--font-display), var(--font-body), sans-serif"
        fontWeight="700"
        fontSize="34"
        letterSpacing="3"
        fill="#FFFFFF"
        transform="rotate(-3 260 408)"
      >
        HOPE SO
      </text>
      <path d="M60 96 v24 M48 108 h24 M452 70 v20 M442 80 h20 M470 420 v18 M461 429 h18" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Coffee cup in a portal (Day card). */
export function CupPortal({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 200 210" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="portal-cup-clip">
          <ellipse cx="100" cy="158" rx="82" ry="28" />
          <rect x="0" y="0" width="200" height="158" />
        </clipPath>
      </defs>
      <ellipse cx="100" cy="158" rx="82" ry="28" fill="#092F52" />
      <ellipse cx="100" cy="158" rx="82" ry="28" fill="none" stroke="#0F4B81" strokeWidth="12" />
      <ellipse cx="100" cy="158" rx="82" ry="28" fill="none" stroke="#FFFFFF" strokeWidth="6" />
      <g clipPath="url(#portal-cup-clip)" stroke="#0F4B81" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M52 78 H138 V120 Q138 172 95 174 Q52 172 52 120 Z" fill="#FFFFFF" />
        <path d="M138 92 Q176 88 170 122 Q166 144 136 140" fill="none" />
        <ellipse cx="95" cy="78" rx="43" ry="8" fill="#9CC3E6" />
      </g>
      <path d="M70 56 q-12 -10 0 -20 q12 -10 0 -20 M100 58 q-12 -10 0 -20 q12 -10 0 -20 M130 56 q-12 -10 0 -20 q12 -10 0 -20" fill="none" stroke="#0F4B81" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 158 A82 28 0 0 0 182 158" fill="none" stroke="#0F4B81" strokeWidth="12" strokeLinecap="round" />
      <path d="M18 158 A82 28 0 0 0 182 158" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Cocktail coupe in a portal (Night card). */
export function CoupePortal({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 200 230" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="portal-coupe-clip">
          <ellipse cx="100" cy="184" rx="78" ry="26" />
          <rect x="0" y="0" width="200" height="184" />
        </clipPath>
      </defs>
      <ellipse cx="100" cy="184" rx="78" ry="26" fill="#061E36" />
      <ellipse cx="100" cy="184" rx="78" ry="26" fill="none" stroke="#0F4B81" strokeWidth="12" />
      <ellipse cx="100" cy="184" rx="78" ry="26" fill="none" stroke="#FFFFFF" strokeWidth="6" />
      <g clipPath="url(#portal-coupe-clip)" stroke="#0F4B81" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 50 H156 Q152 106 100 114 Q48 106 44 50 Z" fill="#FFFFFF" />
        <path d="M51 72 H149 Q145 102 100 108 Q55 102 51 72 Z" fill="#9CC3E6" stroke="none" />
        <rect x="94" y="114" width="12" height="90" fill="#FFFFFF" />
      </g>
      <path d="M70 18 L122 82" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <circle cx="116" cy="74" r="10" fill="#0F4B81" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M22 184 A78 26 0 0 0 178 184" fill="none" stroke="#0F4B81" strokeWidth="12" strokeLinecap="round" />
      <path d="M22 184 A78 26 0 0 0 178 184" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Round sticker with text running around the edge. */
export function RingBadge({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <defs>
        <path id="portal-ring-path" d="M80 80 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
      </defs>
      <circle cx="80" cy="80" r="76" fill="#FFFFFF" />
      <circle cx="80" cy="80" r="69" fill="none" stroke="#0F4B81" strokeWidth="2" strokeDasharray="3 5" />
      <text fontFamily="var(--font-display), var(--font-body), sans-serif" fontWeight="700" fontSize="13" fill="#0F4B81">
        <textPath href="#portal-ring-path" textLength="352" lengthAdjust="spacing">
          GOOD DRINKS · LOUD RECORDS · BIG DREAMS ·
        </textPath>
      </text>
      <circle cx="80" cy="80" r="30" fill="#0F4B81" />
      <circle cx="80" cy="80" r="20" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity=".7" />
      <circle cx="80" cy="80" r="9" fill="#FFFFFF" />
    </svg>
  );
}

/** Red hand-drawn loop that circles the rating number. */
export function RedLoop({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        d="M60 130 C40 60 190 14 300 40 C380 60 390 160 310 210 C230 258 90 240 50 170 C36 146 44 112 80 90"
        fill="none"
        stroke="#E5392B"
        strokeWidth="8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const WAVE_PATHS = {
  menu: "M0 48 V26 C120 -4 260 -6 400 20 C560 48 700 52 860 24 C1000 0 1160 2 1300 24 C1360 33 1410 34 1440 28 V48 Z",
  events: "M0 48 V30 C140 4 300 0 460 24 C620 48 780 50 940 22 C1100 -4 1260 6 1440 32 V48 Z",
  space: "M0 48 V24 C160 50 320 52 480 26 C640 0 800 -2 960 24 C1120 50 1280 44 1440 20 V48 Z",
  rating: "M0 48 V28 C150 2 310 6 470 30 C630 52 790 48 950 22 C1110 -2 1270 8 1440 30 V48 Z",
  visit: "M0 48 V22 C170 48 330 52 490 28 C650 2 810 0 970 26 C1130 52 1290 46 1440 22 V48 Z",
  footer: "M0 48 V26 C130 0 290 -2 450 22 C610 46 770 52 930 26 C1090 2 1250 4 1440 30 V48 Z",
} as const;

export type WaveVariant = keyof typeof WAVE_PATHS;

/**
 * Wavy edge that sits on top of a section and overlaps the one above it.
 * It paints with `currentColor`, so the section sets the colour via CSS.
 */
export function Wave({ variant, className }: { variant: WaveVariant; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={WAVE_PATHS[variant]} fill="currentColor" />
    </svg>
  );
}
