import { useState } from "react";
import PileScreen from "./components/PileScreen.jsx";
import PickScreen from "./components/PickScreen.jsx";
import WishScreen from "./components/WishScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";
import { getSavedWish, saveWish, clearWish } from "./lib/storage.js";

if (new URLSearchParams(window.location.search).has("reset")) {
  clearWish();
  window.history.replaceState(null, "", window.location.pathname);
}

export default function App() {
  const [saved] = useState(getSavedWish);
  const [phase, setPhase] = useState(saved ? "result" : "pile");
  const [result, setResult] = useState(saved);

  const handleResult = (wish, story) => {
    saveWish(wish, story);
    setResult({ wish, story });
    setPhase("result");
  };

  return (
    <main className="vignette min-h-dvh bg-cream">
      {phase === "pile" && <PileScreen onDone={() => setPhase("pick")} />}
      {phase === "pick" && <PickScreen onPick={() => setPhase("wish")} />}
      {phase === "wish" && <WishScreen onResult={handleResult} />}
      {phase === "result" && (
        <ResultScreen wish={result.wish} story={result.story} alreadyUsed={Boolean(saved)} />
      )}
    </main>
  );
}
