import { useEffect, useRef, useState } from "react";
import "./Memorium.css";

// Pepe's Garden — The Memorium Grounds.
// Mikachu, Dec 22 2026: "We need a memorium or a cemetary type
// shit on the grounds" … "a spot for all the pets that have
// passed … ppl should be able to go in and add theirs with a pic
// for their tombstone" … "chica obvs gets a mosolueam and we can
// name the cememtery after pepe and maybe Leos new dog can be
// the groundskeeper lmao"
//
// FLAGS for Mikachu's ruling:
// - Garden name "Pepe's Garden" is a working name until she rules.
// - The groundskeeper is Leo's new dog; his name is NOT invented
//   here — placeholder until Mikachu tells us.
// - Added pets live in this browser only (localStorage) until a
//   shared backend (Supabase) exists; copy says so honestly.
// Tender first; wit only where it's warm.

const SAVE_KEY = "mikaverse-memorium-v1";
const MAX_PETS = 24;
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

const CHICA = {
  id: "chica",
  name: "Chica",
  aka: "Chickaela · Chicaleek",
  epithet: "ride or die",
  inscription: "white and tan baddie. quinceañera gift. forever the main character.",
  story: [
    "Chica came to Mikachu as a quinceañera gift from her abuela — which is to say she arrived the way all the best things in this family arrive: through love, with a story attached.",
    "Her father was Pepe, her grandparents' little chocolate chihuahua back home in Gary, Indiana. Pepe had a job: hear the door for Grandpa when someone was there. He took the job seriously and the fence personally. He was always getting out, and the uncles would go look for him and bring him home.",
    "One day Pepe got out and didn't make it home — hit by a car on his way to see the dog he had gotten pregnant. She had puppies. Abuela gave Mikachu Chica, a white and tan baddie. Her cousin and next-door neighbor Leo — maybe her first non-related best friend — got Chica's brother Butters, who looks completely different, because of course he does.",
    "Chica was Mikachu's ride or die. That is the whole file and also not nearly the whole file. Some dogs are pets. Chica was a chapter. The Verse keeps a garden for chapters like that — and Chica, obviously, gets the mausoleum.",
  ],
};

const STONES = [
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
    inscription: "little chocolate chihuahua of Gary, Indiana. escape artist. father of Chica. the garden is his namesake.",
    story: [
      "Pepe belonged to Mikachu's grandparents in Gary. His job was hearing the door for Grandpa, and he did it with his whole chest. He also got out constantly, and the uncles would find him and bring him home, every time, until the time they couldn't.",
      "He was on his way to see his puppies' mother when he was hit. The puppies came anyway. One of them became a quinceañera gift, a ride or die, and the heart of this garden. Pepe's route home just got longer, that's all. It ends here, with flowers — so the whole garden carries his name now. Pepe's Garden. He'd have escaped it twice by now, and come back for dinner.",
    ],
  },
];

// The groundskeeper: Leo's new dog. Name intentionally not
// invented — Mikachu will tell us. Gentle wit, tends the candles.
const KEEPER_LINES = [
  "oh — hey. sorry, paws were full. i'm the groundskeeper. Leo's dog, new to the family, old soul about gardens.",
  "i check every candle twice a night. if yours goes out, that's just the wind being dramatic. i relight it.",
  "Chica's mausoleum gets fresh flowers first. house rules. she was here first and she outranks me.",
  "Pepe used to escape places like this. i respect it. i also fixed the gate. we contain multitudes.",
  "add your baby to the garden if you want. there's room. there's always room, that's the whole design.",
  "sit as long as you need. i'll be by the gate, hearing doors. somebody in this family has to.",
];

function loadSave() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (raw) return { flowers: {}, candles: {}, pets: [], ...JSON.parse(raw) };
  } catch { /* fresh garden */ }
  return { flowers: {}, candles: {}, pets: [] };
}

// Downscale a photo to a garden-sized data URL so localStorage
// can hold it. Rejects anything that isn't an image.
function photoToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) { reject(new Error("that file isn't a picture")); return; }
    if (file.size > MAX_PHOTO_BYTES) { reject(new Error("that picture is too big for the garden gate (8MB max)")); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const max = 480;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("couldn't read that picture")); };
    img.src = url;
  });
}

function Offerings({ save, toggle, id }) {
  const flower = !!save.flowers[id];
  const candle = !!save.candles[id];
  return (
    <div className="memorium-actions">
      <button type="button" className={flower ? "is-on" : ""} onClick={() => toggle("flowers", id)}>
        {flower ? "🌸 flower left" : "leave a flower"}
      </button>
      <button type="button" className={candle ? "is-on" : ""} onClick={() => toggle("candles", id)}>
        {candle ? "🕯️ candle lit" : "light a candle"}
      </button>
    </div>
  );
}

export default function Memorium() {
  const [save, setSave] = useState(loadSave);
  const [open, setOpen] = useState("chica");
  const [keeperLine, setKeeperLine] = useState(0);
  const [form, setForm] = useState({ name: "", species: "", years: "", story: "", photo: null });
  const [formError, setFormError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* quota / private mode */ }
  }, [save]);

  const toggle = (kind, id) =>
    setSave((s) => ({ ...s, [kind]: { ...s[kind], [id]: !s[kind][id] } }));

  const litCount = Object.values(save.candles).filter(Boolean).length;

  const onPhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const photo = await photoToDataUrl(file);
      setForm((f) => ({ ...f, photo }));
      setFormError("");
    } catch (err) {
      setFormError(err.message);
    }
  };

  const addPet = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) { setFormError("give them their name first — that's the important part"); return; }
    if (save.pets.length >= MAX_PETS) { setFormError("your corner of the garden is full for now (24 stones)"); return; }
    const pet = {
      id: `pet-${Date.now()}`,
      name,
      species: form.species.trim(),
      years: form.years.trim(),
      story: form.story.trim(),
      photo: form.photo,
    };
    // Probe storage before committing so a full quota fails kindly.
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify({ ...save, pets: [...save.pets, pet] }));
    } catch {
      setFormError("the garden couldn't hold that photo — try a smaller one, or add them without a pic for now");
      return;
    }
    setSave((s) => ({ ...s, pets: [...s.pets, pet] }));
    setForm({ name: "", species: "", years: "", story: "", photo: null });
    setFormError("");
    setOpen(pet.id);
  };

  const deletePet = (id) => {
    setSave((s) => {
      const flowers = { ...s.flowers }; delete flowers[id];
      const candles = { ...s.candles }; delete candles[id];
      return { ...s, flowers, candles, pets: s.pets.filter((p) => p.id !== id) };
    });
    setConfirmDelete(null);
    if (open === id) setOpen(null);
  };

  const chicaCandle = !!save.candles.chica;
  const chicaFlower = !!save.flowers.chica;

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
        <div className="memorium-arch" aria-hidden="true">✦ 🐾 ✦</div>
        <h1>🕯️ Pepe's Garden</h1>
        <p className="memorium-subtitle">the Memorium Grounds of the Mikaverse</p>
        <p>
          a moonlit garden for all the pets who have passed — Mikachu's,
          her people's, and now yours too. sit a while. nobody here is in
          a hurry, and everybody here is still on the team.
        </p>
      </header>

      {/* Chica's mausoleum — the centerpiece, obviously. */}
      <section className={`memorium-mausoleum${chicaCandle ? " is-lit" : ""}`} aria-label="Chica's mausoleum">
        <div className="memorium-dome" aria-hidden="true">☾</div>
        <div className="memorium-columns" aria-hidden="true"><span /><span /><span /><span /></div>
        <button type="button" className="memorium-stone-face" onClick={() => setOpen(open === "chica" ? null : "chica")} aria-expanded={open === "chica"}>
          <span className="memorium-glyph" aria-hidden="true">🐾</span>
          <span className="memorium-name memorium-name-grand">{CHICA.name}</span>
          <span className="memorium-aka">{CHICA.aka}</span>
          <span className="memorium-epithet">{CHICA.epithet}</span>
          <span className="memorium-inscription">{CHICA.inscription}</span>
          <span className="memorium-offerings" aria-hidden="true">
            {chicaFlower && <span className="memorium-flower">🌸</span>}
            {chicaCandle && <span className="memorium-candle">🕯️</span>}
          </span>
          <span className="memorium-enter">{open === "chica" ? "step back out" : "step inside her story"}</span>
        </button>
        {open === "chica" && (
          <div className="memorium-story memorium-story-grand">
            {CHICA.story.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
        <Offerings save={save} toggle={toggle} id="chica" />
      </section>

      {/* The groundskeeper — Leo's new dog, name to come. */}
      <section className="memorium-keeper" aria-label="The groundskeeper">
        <div className="memorium-keeper-dog" aria-hidden="true">
          <svg viewBox="0 0 120 90" role="presentation">
            <ellipse cx="58" cy="62" rx="34" ry="20" fill="#8a5a3b" />
            <circle cx="90" cy="42" r="17" fill="#a06a42" />
            <path d="M82 30 q-6 -14 6 -16 q8 8 2 18 z" fill="#6e4527" />
            <ellipse cx="103" cy="48" rx="8" ry="6" fill="#c99b72" />
            <circle cx="106" cy="46" r="2.6" fill="#241243" />
            <circle cx="92" cy="40" r="2.6" fill="#241243" />
            <path d="M26 56 q-16 -4 -18 -18" stroke="#8a5a3b" strokeWidth="7" fill="none" strokeLinecap="round" />
            <rect x="40" y="76" width="8" height="12" rx="3" fill="#6e4527" />
            <rect x="70" y="76" width="8" height="12" rx="3" fill="#6e4527" />
            <path d="M78 52 l14 6 l-4 8 l-14 -6 z" fill="#7a5fc0" />
            <circle cx="86" cy="62" r="3" fill="#ffd94d" />
          </svg>
          <span className="memorium-keeper-lantern">🏮</span>
        </div>
        <div className="memorium-keeper-talk">
          <p className="memorium-keeper-name">the groundskeeper <span>(Leo's dog — name coming, Mikachu will tell us)</span></p>
          <p className="memorium-keeper-line">“{KEEPER_LINES[keeperLine]}”</p>
          <p className="memorium-keeper-meta">
            {litCount === 0
              ? "no candles lit yet tonight. he checked twice."
              : `${litCount} candle${litCount === 1 ? "" : "s"} lit tonight — he tends them all.`}
          </p>
          <button type="button" className="memorium-keeper-btn" onClick={() => setKeeperLine((n) => (n + 1) % KEEPER_LINES.length)}>
            talk to the groundskeeper
          </button>
        </div>
      </section>

      <div className="memorium-garden">
        {STONES.map((stone) => {
          const flower = !!save.flowers[stone.id];
          const candle = !!save.candles[stone.id];
          const isOpen = open === stone.id;
          return (
            <article key={stone.id} className={`memorium-stone${candle ? " is-lit" : ""}`}>
              <button type="button" className="memorium-stone-face" onClick={() => setOpen(isOpen ? null : stone.id)} aria-expanded={isOpen}>
                <span className="memorium-glyph" aria-hidden="true">{stone.glyph}</span>
                <span className="memorium-name">{stone.name}</span>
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
              <Offerings save={save} toggle={toggle} id={stone.id} />
            </article>
          );
        })}

        {save.pets.map((pet) => {
          const flower = !!save.flowers[pet.id];
          const candle = !!save.candles[pet.id];
          const isOpen = open === pet.id;
          return (
            <article key={pet.id} className={`memorium-stone memorium-stone-yours${candle ? " is-lit" : ""}`}>
              <button type="button" className="memorium-stone-face" onClick={() => setOpen(isOpen ? null : pet.id)} aria-expanded={isOpen}>
                {pet.photo
                  ? <img className="memorium-photo" src={pet.photo} alt={pet.name} />
                  : <span className="memorium-glyph" aria-hidden="true">🐾</span>}
                <span className="memorium-name">{pet.name}</span>
                {pet.species && <span className="memorium-epithet">{pet.species}</span>}
                {pet.years && <span className="memorium-aka">{pet.years}</span>}
                <span className="memorium-offerings" aria-hidden="true">
                  {flower && <span className="memorium-flower">🌸</span>}
                  {candle && <span className="memorium-candle">🕯️</span>}
                </span>
              </button>
              {isOpen && pet.story && (
                <div className="memorium-story"><p>{pet.story}</p></div>
              )}
              <Offerings save={save} toggle={toggle} id={pet.id} />
              <div className="memorium-delete">
                {confirmDelete === pet.id ? (
                  <>
                    <span>remove {pet.name}'s stone from your garden?</span>
                    <button type="button" onClick={() => deletePet(pet.id)}>yes, remove</button>
                    <button type="button" onClick={() => setConfirmDelete(null)}>keep them here</button>
                  </>
                ) : (
                  <button type="button" className="memorium-delete-link" onClick={() => setConfirmDelete(pet.id)}>
                    remove this stone
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Add your pet */}
      <section className="memorium-add" aria-label="Add your pet to the garden">
        <h2>🌸 add yours to the garden</h2>
        <p>
          everybody's ride-or-die deserves a stone. give them a name, a pic
          if you have one, and a line or two — the groundskeeper will tend
          their candle too.
        </p>
        <form onSubmit={addPet}>
          <label>
            their name *
            <input value={form.name} maxLength={40} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Biscuit" />
          </label>
          <label>
            species / breed
            <input value={form.species} maxLength={60} onChange={(e) => setForm({ ...form, species: e.target.value })} placeholder="e.g. orange cat, professional menace" />
          </label>
          <label>
            years
            <input value={form.years} maxLength={30} onChange={(e) => setForm({ ...form, years: e.target.value })} placeholder="e.g. 2012 – 2024" />
          </label>
          <label>
            their story
            <textarea value={form.story} maxLength={1200} rows={4} onChange={(e) => setForm({ ...form, story: e.target.value })} placeholder="who they were, what they stole, how they loved you…" />
          </label>
          <div className="memorium-photo-row">
            <button type="button" onClick={() => fileRef.current?.click()}>
              {form.photo ? "change their pic" : "add a pic for their tombstone"}
            </button>
            {form.photo && <img className="memorium-photo-preview" src={form.photo} alt="your pet" />}
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPhoto} />
          </div>
          {formError && <p className="memorium-error" role="alert">{formError}</p>}
          <button type="submit" className="memorium-submit">place their stone 🐾</button>
        </form>
        <p className="memorium-honest">
          honest note: for now, your stones live in this browser on this
          device — the shared garden where everybody can visit each other's
          babies is coming. they are safe here, and they are yours.
        </p>
      </section>

      <footer className="memorium-foot">
        <p>
          for Chica, Luna, Romeo, Pepe — and every baby anybody has ever
          loved and lost. the garden has room. that's the whole point of
          the Mikaverse: love, acceptance, and a place for everybody —
          including the ones we miss.
        </p>
      </footer>
    </div>
  );
}
