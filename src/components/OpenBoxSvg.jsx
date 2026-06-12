import { useId } from "react";

/* dark bark, light wood showing through notches — like the prop twig */
const BARK_DARK = "#382713";
const BARK_LIGHT = "#6a4827";
const WOOD = "#ecd9bd";

/**
 * The box with its end opened, willow twig pulled out in front.
 * Add snapped to break the twig apart (60/40, clean disconnect).
 */
export default function OpenBoxSvg({ snapped = false, className = "" }) {
  const id = useId();
  const grain = `grain-${id}`;
  const arc = `arc-${id}`;

  return (
    <svg
      viewBox="0 0 420 150"
      className={`${snapped ? "snapped" : ""} ${className}`}
      aria-label="Opened One Wish Willow box with a willow twig"
    >
      <defs>
        <filter id={grain}>
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 0 0.08  0 0 0 0.6 0"
          />
        </filter>
        <path id={arc} d="M 52 62 Q 190 20 330 62" fill="none" />
      </defs>

      {/* closed end cap on the left */}
      <path d="M 28 12 L 28 86 L 4 75 Z" fill="#f5e4cc" stroke="#8b0000" strokeWidth="1.5" />
      <path d="M 26 20 L 26 80 L 9 72 Z" fill="none" stroke="#d41b1b" strokeWidth="1" />

      {/* main face */}
      <path d="M 28 12 L 348 12 L 348 86 L 28 86 Z" fill="#f5e4cc" stroke="#8b0000" strokeWidth="1.5" />

      {/* opened right end: dark inside + flap swung out */}
      <path d="M 348 12 L 362 19 L 362 80 L 348 86 Z" fill="#4a2f17" />
      <path d="M 362 19 L 402 6 L 410 60 L 362 80 Z" fill="#ecd6b8" stroke="#8b0000" strokeWidth="1.5" />
      <path d="M 368 24 L 398 14 L 404 54 L 368 72 Z" fill="none" stroke="#d41b1b" strokeWidth="1" />

      {/* title + sparkles on the face */}
      <text fill="#d41b1b" fontSize="24" fontWeight="bold" letterSpacing="0.5" textAnchor="middle">
        <textPath href={`#${arc}`} startOffset="50%">
          ONE WISH WILLOW
        </textPath>
      </text>
      <circle cx="60" cy="74" r="1.6" fill="#d41b1b" />
      <circle cx="90" cy="78" r="2" fill="#d41b1b" />
      <circle cx="300" cy="76" r="1.6" fill="#d41b1b" />
      <circle cx="326" cy="70" r="2" fill="#d41b1b" />
      <circle cx="64" cy="26" r="1.5" fill="#d41b1b" />
      <circle cx="330" cy="28" r="1.5" fill="#d41b1b" />

      <rect x="0" y="0" width="412" height="90" filter={`url(#${grain})`} opacity="0.13" />

      {/* twig — left piece (60%) */}
      <g className="twig-left">
        <path
          d="M 100 116 L 110 111 L 124 114 L 138 109 L 154 113 L 168 109 L 184 113 L 198 110 L 214 114 L 226 111 L 233 115 L 233 124 L 224 128 L 210 124 L 196 128 L 180 125 L 164 129 L 148 125 L 132 128 L 116 124 L 104 126 Z"
          fill={BARK_DARK}
        />
        {/* stub branch */}
        <path d="M 146 112 L 134 99 L 140 96 L 151 110 Z" fill={BARK_DARK} />
        <circle cx="137" cy="99" r="1.4" fill={WOOD} />
        {/* lighter bark ridges */}
        <path d="M 112 114 L 130 112 L 130 116 L 112 118 Z" fill={BARK_LIGHT} opacity="0.9" />
        <path d="M 160 112 L 178 111 L 178 115 L 160 116 Z" fill={BARK_LIGHT} opacity="0.9" />
        <path d="M 200 113 L 218 112 L 218 116 L 200 117 Z" fill={BARK_LIGHT} opacity="0.9" />
        {/* light wood notches */}
        <ellipse cx="120" cy="121" rx="4" ry="1.6" fill={WOOD} transform="rotate(-8 120 121)" />
        <ellipse cx="145" cy="118" rx="3" ry="1.4" fill={WOOD} transform="rotate(6 145 118)" />
        <ellipse cx="172" cy="122" rx="4.5" ry="1.7" fill={WOOD} transform="rotate(-5 172 122)" />
        <ellipse cx="199" cy="119" rx="3" ry="1.3" fill={WOOD} transform="rotate(8 199 119)" />
        <ellipse cx="222" cy="122" rx="3.5" ry="1.5" fill={WOOD} transform="rotate(-6 222 122)" />
        {/* jagged break face */}
        <path d="M 233 115 L 237 117 L 234 119 L 238 121 L 233 124 Z" fill="#d9c2a0" />
      </g>

      {/* twig — right piece (40%) */}
      <g className="twig-right">
        <path
          d="M 231 114 L 242 110 L 256 114 L 270 110 L 284 114 L 298 111 L 312 114 L 320 112 L 320 122 L 310 126 L 296 123 L 282 127 L 268 123 L 254 127 L 242 124 L 231 125 Z"
          fill={BARK_DARK}
        />
        {/* stub branch */}
        <path d="M 292 124 L 301 136 L 295 139 L 286 126 Z" fill={BARK_DARK} />
        <circle cx="297" cy="136" r="1.3" fill={WOOD} />
        {/* lighter bark ridges */}
        <path d="M 240 112 L 258 111 L 258 115 L 240 116 Z" fill={BARK_LIGHT} opacity="0.9" />
        <path d="M 286 113 L 304 112 L 304 116 L 286 117 Z" fill={BARK_LIGHT} opacity="0.9" />
        {/* light wood notches */}
        <ellipse cx="250" cy="119" rx="4" ry="1.6" fill={WOOD} transform="rotate(-7 250 119)" />
        <ellipse cx="274" cy="121" rx="3.4" ry="1.4" fill={WOOD} transform="rotate(6 274 121)" />
        <ellipse cx="300" cy="118" rx="4" ry="1.5" fill={WOOD} transform="rotate(-5 300 118)" />
        <ellipse cx="314" cy="120" rx="2.6" ry="1.2" fill={WOOD} transform="rotate(8 314 120)" />
        {/* jagged break face */}
        <path d="M 231 114 L 227 116 L 230 118 L 226 121 L 231 125 Z" fill="#d9c2a0" />
      </g>
    </svg>
  );
}
