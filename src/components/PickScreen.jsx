import { useState } from "react";
import BoxSvg from "./BoxSvg.jsx";

// loosely scattered, like boxes dumped on a table — offsets stay small for mobile
const FAN = [
  { deg: -21, x: -26, y: 2 },
  { deg: 9, x: 24, y: -6 },
  { deg: -5, x: -12, y: 5 },
  { deg: 17, x: 30, y: -3 },
  { deg: -13, x: -30, y: 6 },
  { deg: 24, x: 10, y: -8 },
];

export default function PickScreen({ onPick }) {
  const [picked, setPicked] = useState(null);

  const handlePick = (i) => {
    if (picked !== null) return;
    setPicked(i);
    setTimeout(onPick, 650);
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4 text-center">
      <h1 className="animate-rise-in text-3xl font-bold text-oww-red sm:text-4xl">
        Choose your willow.
      </h1>

      <div className="flex w-full max-w-md flex-col items-center">
        {FAN.map(({ deg, x, y }, i) => {
          const isPicked = picked === i;
          const dimmed = picked !== null && !isPicked;
          return (
            <button
              key={i}
              onClick={() => handlePick(i)}
              aria-label={`Willow box ${i + 1}`}
              className={`group -my-5 w-72 cursor-pointer transition-all duration-300 sm:w-80 ${
                isPicked ? "animate-zoom-pick z-10" : ""
              } ${dimmed ? "opacity-0 transition-opacity" : ""}`}
              style={{
                transform: `translate(${x}px, ${y}px) rotate(${deg}deg)`,
                animationDelay: picked === null ? `${i * 70}ms` : undefined,
              }}
            >
              <span className="block animate-fan-in transition-transform duration-200 group-hover:-translate-y-2 group-active:-translate-y-2" style={{ animationDelay: `${i * 70}ms` }}>
                <BoxSvg className="w-full drop-shadow-md" />
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-sm uppercase tracking-widest text-oww-dark/70">
        spark the middle and break in half ✦
      </p>
    </div>
  );
}
