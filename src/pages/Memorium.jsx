import { useEffect, useState } from "react";
import "./Memorium.css";

// The Memorium Grounds — Mikachu, Dec 22 2026: "We need a
// memorium or a cemetary type shit on the grounds." Romeo and
// Luna had sections; Chica did not. Now she does — hers is the
// heart of the garden. Tender first; wit only where it's warm.

const SAVE_KEY = "mikaverse-memorium-v1";

const STONES = [
  {
    id: "chica",
    name: "Chica",
    aka: "Chickaela · Chicaleek",
    epithet: "ride or die",
    glyph: "🐾",
    featured: true,
    inscription: "white and tan baddie. quinceañera gift. forever the main character.",
    story: [
      "Chica came to Mikachu as a quinceañera gift from her abuela — which is to say she arrived the way all the best things in this family arrive: through love, with a story attached.",
      "Her father was Pepe, her grandparents' little chocolate chihuahua back home in Gary, Indiana. Pepe had a job: hear the door for Grandpa when someone was there. He took the job seriously and the fence personally. He was always getting out, and the uncles would go look for him and bring him home.",
      "One day Pepe got out and didn't make it home — hit by a car on his way to see the dog he had gotten pregnant. She had puppies. Abuela gave Mikachu Chica, a white and tan baddie. Her cousin and next-door neighbor Leo — maybe her first non-related best friend — got Chica's brother Butters, who looks completely different, because of course he does.",
      "Chica was Mikachu's ride or die. That is the whole file and also not nearly the whole file. Some dogs are pets. Chica was a chapter. The Verse keeps a garden for chapters like that.",
    ],
  },
  {
    id: "luna",
    name: "Luna",
    epithet: "badge verified",
    glyph: "☾",
    inscription: "detective. dachshund. verdict: loved, permanently.",
    story: [
      "Luna passed within the past year, and the Mikaverse has kept her badge polished ever since — it's verified at every startup, before the desktop, before anything. Some of us are load-bearing.",
      "She leads the mystery-dogs. She judges the Glitch Serpent runs. She is not gone from here; she is on duty, in the way that matters.",
    ],
  },
  {
    id: "romeo",
    name: "Romeo",
    epithet: "still on the team",
    glyph: "✦",
    inscription: "Kat's bearded dragon. framed photo, sunny spot, warm towels.",
    story: [
      "Romeo passed this year. His framed photo hangs in the Snips & Spells salon, and a humanoid bearded dragon carries his name, drives the Butter Van, and keeps the book like it owes him money.",
      "Still on the team, both of them. That's how it works here.",
    ],
  },
  {
    id: "pepe",
    name: "Pepe",
    epithet: "he heard the door",
    glyph: "★",
    inscription: "little chocolate chihuahua of Gary, Indiana. escape artist. father of Chica.",
    story: [
      "Pepe belonged to Mikachu's grandparents in Gary. His job was hearing the door for Grandpa, and he did it with his whole chest. He also got out constantly, and the uncles would find him and bring him home, every time, until the time they couldn't.",
      "He was on his way to see his puppies' mother when he was hit. The puppies came anyway. One of them became a quinceañera gift, a ride or die, and the heart of this garden. Pepe's route home just got longer, that's all. It ends here, with flowers.",
    ],
  },
];

function loadSave() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (raw) return { flowers: {}, candles: {}, ...JSON.parse(raw) };
  } catch { /* fresh garden */ }
  return { flowers: {}, candles: {} };
}

export default function Memorium() {
  const [save, setSave] = useState(loadSave);
  const [open, setOpen] = useState("chica");

  useEffect(() => {
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private mode */ }
  }, [save]);

  const toggle = (kind, id) =>
    setSave((s) => ({ ...s, [kind]: { ...s[kind], [id]: !s[kind][id] } }));

  return (
    <div className="memorium">
      <div className="memorium-sky" aria-hidden="true">
        <span className="memorium-moon">☾</span>
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i} className="memorium-star" style={{
            left: `${(i * 37) % 100}%`, top: `${(i * 23) % 55}%`,
            animationDelay: `${(i % 7) * 0.6}s`,
          }} />
        ))}
      </div>
      <header className="memorium-head">
        <h1>🕯️ The Memorium Grounds</h1>
        <p>
          a moonlit garden on the grounds of the Mikaverse, for the ones
          who loved us first and best. sit a while. nobody here is in a hurry,
          and everybody here is still on the team.
        </p>
      </header>

      <div className="memorium-garden">
        {STONES.map((stone) => {
          const flower = !!save.flowers[stone.id];
          const candle = !!save.candles[stone.id];
          const isOpen = open === stone.id;
          return (
            <article key={stone.id} className={`memorium-stone${stone.featured ? " is-featured" : ""}${candle ? " is-lit" : ""}`}>
              <button type="button" className="memorium-stone-face" onClick={() => setOpen(isOpen ? null : stone.id)} aria-expanded={isOpen}>
                <span className="memorium-glyph" aria-hidden="true">{stone.glyph}</span>
                <span className="memorium-name">{stone.name}</span>
                {stone.aka && <span className="memorium-aka">{stone.aka}</span>}
                <span className="memorium-epithet">{stone.epithet}</span>
                <span className="memorium-inscription">{stone.inscription}</span>
                <span className="memorium-offerings" aria-hidden="true">
                  {flower && <span className="memorium-flower">🌸</span>}
                  {candle && <span className="memorium-candle">🕯️</span>}
                </span>
              </button>
              {isOpen && (
                <div className="memorium-story">
                  {stone.story.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              )}
              <div className="memorium-actions">
                <button type="button" className={flower ? "is-on" : ""} onClick={() => toggle("flowers", stone.id)}>
                  {flower ? "🌸 flower left" : "leave a flower"}
                </button>
                <button type="button" className={candle ? "is-on" : ""} onClick={() => toggle("candles", stone.id)}>
                  {candle ? "🕯️ candle lit" : "light a candle"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <footer className="memorium-foot">
        <p>
          for Chica, Luna, Romeo, and Pepe — and for every Glitch carrying
          somebody. leave a flower for yours too. the garden has room.
          that's the whole point of the Mikaverse: love, acceptance, and a
          place for everybody — including the ones we miss.
        </p>
      </footer>
    </div>
  );
}
