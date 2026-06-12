const MODEL = "anthropic/claude-haiku-4.5";

const CURSED_OUTCOMES = [
  "cursed granting — the wish comes true in the worst possible way",
  "literal interpretation — the exact words are honored, the intent is not",
  "cosmic overcorrection — the universe overshoots wildly to balance it",
  "social disaster — the wish works but publicly humiliates them",
  "legal chaos — the wish works and is somehow very illegal",
  "body horror — the wish reshapes them in an unsettling way",
  "romantic nightmare — love arrives, far too much of it",
];

const LUCKY_OUTCOME =
  "lucky ending — against all odds the wish somehow just... works out beautifully, with one tiny strange detail";

const FALLBACKS = [
  () => `It happens at 3:07 a.m., all at once, in your kitchen. The neighbors file a report. You are now locally famous and legally unexplainable.`,
  () => `It comes true, but slightly wrong. Your life is now a rerun of itself where everyone claps every time you enter a room. Forever.`,
  () => `It works. Unfortunately the universe balances the books by giving your reflection a head start. It waves first now. You're still negotiating.`,
  () => `Twelve crows make it happen overnight. Then they unionize inside your attic. Dues are owed.`,
  () => `It works so hard that physics takes a personal day. Gravity now applies to you on a subscription basis, and the free trial just ended.`,
  () => `It becomes true retroactively. It has technically always been true. Nobody remembers otherwise, which is exactly why everyone keeps thanking you nervously.`,
  () => `It comes true, notarized, irreversible. The fine print was in tree rings. Per clause 9, every door you open from now on opens onto the same room.`,
  () => `It arrives by mail, postage due. You pay in handshakes. You now owe the mailman one favor, unspecified, redeemable at the worst possible moment.`,
];

function pickOutcome() {
  if (Math.random() < 0.2) return LUCKY_OUTCOME;
  return CURSED_OUTCOMES[Math.floor(Math.random() * CURSED_OUTCOMES.length)];
}

function fallbackStory() {
  return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)]();
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method not allowed" });
  }

  const wish = String(req.body?.wish ?? "").trim().slice(0, 125);
  if (!wish) {
    return res.status(400).json({ error: "wish required" });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ story: fallbackStory() });
  }

  const outcome = pickOutcome();

  try {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 200,
        messages: [
          {
            role: "system",
            content:
              "Someone made a wish and it came true, monkey's-paw style. Write what happens next as plain events — " +
              "never mention the wish, wishing, granting, willows, magic, or any mechanism. It simply happens. " +
              "Second person, present tense, deadpan. Outcome to write: " +
              outcome +
              ". Rules: maximum 40 words, 2-4 short sentences, weird and mind-blowing but instantly understandable, " +
              "no preamble, no quotes around the whole thing, plain text only, no emojis.",
          },
          { role: "user", content: wish },
        ],
      }),
    });

    if (!r.ok) throw new Error(`openrouter ${r.status}`);
    const data = await r.json();
    const story = data.choices?.[0]?.message?.content?.trim();
    if (!story) throw new Error("empty completion");

    return res.status(200).json({ story });
  } catch {
    return res.status(200).json({ story: fallbackStory() });
  }
}
