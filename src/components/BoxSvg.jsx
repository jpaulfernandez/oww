import { useId } from "react";
import logo from "../logo.webp";

const SPARKLES = [
  [42, 78, 2], [58, 82, 1.4], [76, 84, 2.2], [96, 82, 1.5],
  [46, 32, 1.6], [64, 24, 2], [86, 20, 1.4], [110, 24, 1.8],
  [310, 26, 1.6], [326, 34, 2], [318, 78, 1.5], [304, 84, 2],
  [120, 86, 1.4], [300, 20, 1.4],
];

function Star({ x, y, s }) {
  return (
    <path
      d={`M ${x} ${y - s * 2} L ${x + s * 0.6} ${y - s * 0.6} L ${x + s * 2} ${y} L ${x + s * 0.6} ${y + s * 0.6} L ${x} ${y + s * 2} L ${x - s * 0.6} ${y + s * 0.6} L ${x - s * 2} ${y} L ${x - s * 0.6} ${y - s * 0.6} Z`}
      fill="#d41b1b"
    />
  );
}

export default function BoxSvg({ className = "" }) {
  const id = useId();
  const grain = `grain-${id}`;
  const arc = `arc-${id}`;
  const clip = `clip-${id}`;

  return (
    <svg viewBox="0 0 420 100" className={className} aria-label="One Wish Willow box">
      <defs>
        <filter id={grain}>
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 0 0.08  0 0 0 0.6 0"
          />
        </filter>
        <path id={arc} d="M 36 66 Q 182 12 330 66" fill="none" />
        <clipPath id={clip}>
          <path d="M 30 10 L 392 10 L 416 90 L 30 90 Z M 28 12 L 28 88 L 4 76 Z" />
        </clipPath>
      </defs>

      {/* triangular end cap (toblerone end) */}
      <path d="M 28 12 L 28 88 L 4 76 Z" fill="#f5e4cc" stroke="#8b0000" strokeWidth="1.5" />
      <path d="M 26 20 L 26 82 L 9 73 Z" fill="none" stroke="#d41b1b" strokeWidth="1" />
      <g
        fill="#d41b1b"
        fontSize="6.5"
        fontWeight="bold"
        textAnchor="middle"
        transform="rotate(-90 19 52)"
      >
        <text x="19" y="46">ONE</text>
        <text x="19" y="53">WISH</text>
        <text x="19" y="60">WILLOW</text>
      </g>

      {/* main face */}
      <path d="M 30 10 L 392 10 L 416 90 L 30 90 Z" fill="#f5e4cc" stroke="#8b0000" strokeWidth="1.5" />

      {/* red diagonal band at the right end */}
      <path d="M 336 10 L 392 10 L 416 90 L 366 90 Z" fill="#d41b1b" />
      <path d="M 330 10 L 336 10 L 366 90 L 360 90 Z" fill="#8b0000" opacity="0.6" />

      <text
        transform="translate(363 22) rotate(70)"
        fill="#f5e4cc"
        fontSize="10"
        fontWeight="bold"
        letterSpacing="1"
      >
        ✦ AMAZE YOUR FRIENDS!
      </text>

      {/* box logo art, enlarged and centered */}
      <image href={logo} x="118" y="36" width="184" height="52" preserveAspectRatio="xMidYMid meet" />

      {/* full title arching over and through the logo */}
      <text fill="#d41b1b" fontSize="26" fontWeight="bold" letterSpacing="0.5" textAnchor="middle">
        <textPath href={`#${arc}`} startOffset="50%">
          ONE WISH WILLOW
        </textPath>
      </text>

      {/* sparkle scatter around title and logo */}
      {SPARKLES.map(([x, y, s], i) =>
        i % 3 === 0 ? (
          <Star key={i} x={x} y={y} s={s} />
        ) : (
          <circle key={i} cx={x} cy={y} r={s * 0.8} fill="#d41b1b" />
        )
      )}

      {/* "You only get ONE WISH" badge */}
      <g transform="translate(314 58) rotate(-6)">
        <rect x="0" y="0" width="74" height="24" rx="12" fill="#d41b1b" stroke="#8b0000" strokeWidth="1" />
        <text x="37" y="10.5" fill="#f5e4cc" fontSize="7.5" fontWeight="bold" textAnchor="middle">
          You only get
        </text>
        <text x="37" y="19.5" fill="#f5e4cc" fontSize="8.5" fontWeight="bold" textAnchor="middle">
          ONE WISH
        </text>
      </g>

      {/* aged-paper grain over everything, clipped to the box */}
      <rect
        x="0"
        y="0"
        width="420"
        height="100"
        clipPath={`url(#${clip})`}
        filter={`url(#${grain})`}
        opacity="0.14"
      />
    </svg>
  );
}
