import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import BoxSvg from "./BoxSvg.jsx";

/* One card, em-sized so the on-screen preview and the 1080x1920 export share markup */
function StoryCard({ wish, story, style, innerRef }) {
  return (
    <div
      ref={innerRef}
      style={style}
      className="flex aspect-[9/16] w-full flex-col items-center justify-between border-[0.5em] border-oww-red bg-cream p-[1.5em] text-center"
    >
      <div className="w-full">
        <BoxSvg className="mx-auto w-[80%] drop-shadow-sm" />
        <p className="mt-[1.5em] text-[0.8em] uppercase tracking-[0.3em] text-oww-dark/70">
          you wished for
        </p>
        <p className="mt-[0.5em] text-[1.2em] font-bold text-oww-dark">“{wish}”</p>
      </div>

      <div className="px-[0.5em]">
        <p className="text-[0.9em] text-oww-red">✦ ✦ ✦</p>
        <p className="mt-[0.8em] text-[1.5em] font-bold leading-snug text-oww-red">{story}</p>
      </div>

      <div className="w-full border-t-2 border-oww-red/40 pt-[1em]">
        <p className="text-[1em] font-bold uppercase tracking-[0.2em] text-oww-red">
          One Wish Willow™
        </p>
        <p className="mt-[0.3em] text-[0.7em] uppercase tracking-[0.25em] text-oww-dark/70">
          you only get one wish
        </p>
      </div>
    </div>
  );
}

export default function ResultScreen({ wish, story, alreadyUsed }) {
  const exportRef = useRef(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!exportRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await toPng(exportRef.current, { pixelRatio: 1, cacheBust: true });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "one-wish-willow.png";
      a.click();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-10 text-center">
      {alreadyUsed && (
        <p className="animate-rise-in text-sm uppercase tracking-widest text-oww-dark/70">
          you already used your wish
        </p>
      )}

      <div className="w-full max-w-xs animate-rise-in shadow-xl" style={{ animationDelay: "0.1s" }}>
        <StoryCard wish={wish} story={story} style={{ fontSize: "16px" }} />
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="animate-rise-in cursor-pointer rounded-full bg-oww-red px-10 py-4 text-xl font-bold uppercase tracking-widest text-cream shadow-md transition-transform enabled:hover:scale-105 enabled:active:scale-95 disabled:opacity-50"
        style={{ animationDelay: "0.25s" }}
      >
        {saving ? "Saving…" : "Save for your story"}
      </button>

      <p className="text-xs uppercase tracking-widest text-oww-dark/50">
        you only got one wish.
      </p>

      {/* hidden 1080x1920 export node */}
      <div className="pointer-events-none fixed -left-[3000px] top-0">
        <div style={{ width: 1080, height: 1920 }}>
          <StoryCard innerRef={exportRef} wish={wish} story={story} style={{ fontSize: "45px", width: 1080, height: 1920 }} />
        </div>
      </div>
    </div>
  );
}
