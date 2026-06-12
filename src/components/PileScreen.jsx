import { useState } from "react";
import BoxSvg from "./BoxSvg.jsx";

const PILE = [
  { rotate: -14, x: -8, y: 70 },
  { rotate: 9, x: 14, y: 44 },
  { rotate: -5, x: -18, y: 20 },
  { rotate: 16, x: 20, y: -4 },
  { rotate: -10, x: -6, y: -28 },
  { rotate: 4, x: 8, y: -52 },
];

export default function PileScreen({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  const handleTap = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onDone, 950);
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-10 px-6 text-center">
      <h1 className="animate-rise-in text-4xl font-bold text-oww-red sm:text-5xl">
        What are you
        <br />
        wishing for?
      </h1>

      <button
        onClick={handleTap}
        aria-label="Open the pile of One Wish Willows"
        className={`relative h-72 w-full max-w-md cursor-pointer ${
          leaving ? "animate-pile-shake" : ""
        }`}
      >
        <span
          className={`absolute inset-0 block ${leaving ? "animate-pile-scatter" : ""}`}
          style={leaving ? { animationDelay: "0.5s" } : undefined}
        >
          {PILE.map((b, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 block w-72 sm:w-80"
              style={{
                transform: `translate(calc(-50% + ${b.x}px), calc(-50% + ${b.y}px)) rotate(${b.rotate}deg)`,
              }}
            >
              <BoxSvg className="w-full drop-shadow-md" />
            </span>
          ))}
        </span>
      </button>

      <p className="text-sm uppercase tracking-widest text-oww-dark/70">tap the pile</p>
    </div>
  );
}
