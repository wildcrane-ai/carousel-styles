const NEWSPRINT_NOISE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
  <filter id="f" x="0%" y="0%" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="11" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
  <rect width="320" height="320" filter="url(#f)" opacity="0.16"/>
  <g fill="#46443F" opacity="0.13">
    <circle cx="28" cy="44" r="0.8"/><circle cx="142" cy="21" r="0.65"/><circle cx="268" cy="58" r="0.9"/>
    <circle cx="84" cy="134" r="0.7"/><circle cx="212" cy="148" r="0.85"/><circle cx="42" cy="236" r="0.75"/>
    <circle cx="176" cy="264" r="0.9"/><circle cx="288" cy="212" r="0.7"/><circle cx="118" cy="296" r="0.8"/>
  </g>
</svg>`;

const BROADSHEET_FOLD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1440" viewBox="0 0 1080 1440">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="48%" stop-color="#D5D2CA" stop-opacity="0.12"/>
      <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#CCC9C0" stop-opacity="0.16"/>
    </linearGradient>
    <radialGradient id="g2" cx="24%" cy="18%" r="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#C8C4BA" stop-opacity="0.14"/>
    </radialGradient>
  </defs>
  <rect width="1080" height="1440" fill="url(#g1)"/>
  <rect width="1080" height="1440" fill="url(#g2)"/>
</svg>`;

export const NEWSPRINT_GRAIN_URI = `data:image/svg+xml,${encodeURIComponent(NEWSPRINT_NOISE_SVG)}`;
export const BROADSHEET_WASH_URI = `data:image/svg+xml,${encodeURIComponent(BROADSHEET_FOLD_SVG)}`;
