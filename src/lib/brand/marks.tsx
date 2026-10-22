// Static Hali marks for generated images (next/og), from the design system's assets/icons SVG masters.

const TILE = "M14 0H44L64 20V50A14 14 0 0 1 50 64H14A14 14 0 0 1 0 50V14A14 14 0 0 1 14 0Z";
const FLAP = "M44 0V14A6 6 0 0 0 50 20H64Z";
const H = "M22 16V52M22 40A10 10 0 0 1 42 40V52";

/** assets/icons/app-icon-full-bleed.svg: the folded tile filling the square (apple-touch, PWA). */
export function FullBleedIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" fill="#FBFAF7" />
      <path d="M0 0H44L64 20V64H0Z" fill="#285B57" />
      <path d={FLAP} fill="#D3E6E3" />
      <path d={H} fill="none" stroke="#FBFAF7" strokeWidth="8" />
    </svg>
  );
}

/** assets/icons/app-icon-maskable.svg: symbol inside the maskable safe zone. */
export function MaskableIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" fill="#1E4744" />
      <g transform="translate(13.12 13.12) scale(0.59)">
        <path d={TILE} fill="#285B57" />
        <path d={FLAP} fill="#D3E6E3" />
        <path d={H} fill="none" stroke="#FBFAF7" strokeWidth="8" />
      </g>
    </svg>
  );
}

/** assets/icons/og-image.svg: reverse lockup on ink, 1200×630. */
export function OgCard() {
  return (
    <svg width="1200" height="630" viewBox="0 0 1200 630">
      <rect width="1200" height="630" fill="#1C1A18" />
      <g transform="translate(330 243) scale(2)">
        <g transform="scale(1.125)">
          <path d={TILE} fill="#FBFAF7" />
          <path d={FLAP} fill="#86B9B3" />
          <path d={H} fill="none" stroke="#1C1A18" strokeWidth="8" />
        </g>
        <g transform="translate(94 0)">
          <g fill="none" stroke="#FBFAF7" strokeWidth="9">
            <path d="M4.5 0V72M4.5 48.5A16 16 0 0 1 36.5 48.5V72" />
            <circle cx="73" cy="50" r="17.5" />
            <path d="M90.5 28V72M109.5 0V72M128.5 28V72" />
          </g>
          <path d="M123 4H130L135 9V16H123Z" fill="#86B9B3" />
          <path d="M130 4V9H135Z" fill="#D3E6E3" />
        </g>
      </g>
    </svg>
  );
}
