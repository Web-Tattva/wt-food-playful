/**
 * Lightweight hand-drawn SVG illustrations & playful bakery doodles.
 * Pure inline SVG (zero network requests, zero rasterisation overhead).
 */
export function HandDrawnUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M3 9.5C52 3.5 138 2.5 217 8.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M18 12C76 7 152 6.5 204 10.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function SparkleDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 4C25.2 14.5 33.5 22.8 44 24C33.5 25.2 25.2 33.5 24 44C22.8 33.5 14.5 25.2 4 24C14.5 22.8 22.8 14.5 24 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StaticSteamDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20 50C16 41 24 34 20 24C18 19 21 14 23 11"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M34 52C38 42 29 33 34 22C36 17 33 11 31 8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M46 48C43 40 50 34 46 25"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WavyDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 28"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M0 14C60 2 120 26 180 14C240 2 300 26 360 14C420 2 480 26 540 14C600 2 660 26 720 14C780 2 840 26 900 14C960 2 1020 26 1080 14C1140 2 1180 20 1200 14"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="10 10"
        opacity="0.3"
      />
    </svg>
  );
}
