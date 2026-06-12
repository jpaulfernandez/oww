const LOCAL_FALLBACKS = [
  () => `It happens at 3:07 a.m., all at once, in your kitchen. The neighbors file a report. You are now locally famous and legally unexplainable.`,
  () => `It comes true, but slightly wrong. Your life is now a rerun of itself where everyone claps every time you enter a room. Forever.`,
  () => `It works. Unfortunately the universe balances the books by giving your reflection a head start. It waves first now. You're still negotiating.`,
];

export async function makeWish(wish) {
  try {
    const res = await fetch("/api/wish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wish }),
    });
    if (!res.ok) throw new Error(`api ${res.status}`);
    const { story } = await res.json();
    if (!story) throw new Error("empty story");
    return story;
  } catch {
    // no API (plain vite dev) or it failed — never dead-end the wish
    return LOCAL_FALLBACKS[Math.floor(Math.random() * LOCAL_FALLBACKS.length)]();
  }
}
