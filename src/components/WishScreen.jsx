import { useRef, useState } from "react";
import OpenBoxSvg from "./OpenBoxSvg.jsx";
import { makeWish } from "../lib/willow.js";

const MAX = 125;

export default function WishScreen({ onResult }) {
  const [wish, setWish] = useState("");
  const [snapped, setSnapped] = useState(false);
  const submitting = useRef(false);

  const handleCrack = async () => {
    const trimmed = wish.trim();
    if (!trimmed || submitting.current) return;
    submitting.current = true;

    setSnapped(true);
    new Audio("/crack.wav").play().catch(() => {});

    // let the crack land, then the ending just... happened
    const [story] = await Promise.all([
      makeWish(trimmed),
      new Promise((r) => setTimeout(r, 1100)),
    ]);
    onResult(trimmed, story);
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <OpenBoxSvg snapped={snapped} className="w-full max-w-md animate-rise-in drop-shadow-md" />

      <h1 className="text-3xl font-bold text-oww-red sm:text-4xl">
        You only got <span className="text-oww-dark">ONE</span> wish
      </h1>

      <div className="w-full max-w-md">
        <textarea
          value={wish}
          onChange={(e) => setWish(e.target.value.slice(0, MAX))}
          disabled={snapped}
          rows={3}
          placeholder="I wish…"
          autoFocus
          className="w-full resize-none rounded-lg border-2 border-oww-red bg-cream p-4 text-lg text-oww-dark placeholder-oww-dark/40 outline-none focus:border-oww-dark disabled:opacity-60"
        />
        <p className="mt-1 text-right text-xs text-oww-dark/60">
          {wish.length}/{MAX}
        </p>
      </div>

      <button
        onClick={handleCrack}
        disabled={!wish.trim() || snapped}
        className="cursor-pointer rounded-full bg-oww-red px-12 py-4 text-2xl font-bold uppercase tracking-widest text-cream shadow-md transition-transform enabled:hover:scale-105 enabled:active:scale-95 disabled:opacity-40"
      >
        Crack it
      </button>
    </div>
  );
}
