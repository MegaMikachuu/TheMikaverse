// ============================================================
// CONTEXT PANEL — CAM 00 side monitor (Dec 21, 2026
// playtest tweak). Mikachu: "on the side next to the cam
// the blank space should be showing who you're talking to
// or what you're doing."
//
// Speaker mode: portrait + name plate + status line.
// Narration mode: location + activity + shift status.
// Hub: OG Mikachu presence card + shift status.
// Phone: slim strip (portrait chip + one-liner).
// Display-only — no save shape changes.
// ============================================================
import { GameSprite } from "./GameScenes.jsx";
import "./ContextPanel.css";

// Speakers with real sprite art in GameScenes.
const SPRITE_PORTRAITS = {
  mikachu: "mikachu",
  don: "don",
  rosa: "rosa",
  nurse: "nurse",
  shadow: "shadow",
  collector: "collector",
  watcher: "watcher",
  voice: "voice",
};

// Small pixel SVG portraits for speakers without sprite art.
function SvgPortrait({ id }) {
  const common = {
    viewBox: "0 0 100 100",
    className: "cog-ctx-svg",
    "aria-hidden": true,
    shapeRendering: "crispEdges",
  };
  switch (id) {
    case "products":
      return (
        <svg {...common}>
          <rect x="8" y="70" width="84" height="6" fill="#5b3a8c" />
          <rect x="14" y="38" width="20" height="32" fill="#2ee6a8" />
          <rect x="40" y="30" width="20" height="40" fill="#f5c542" />
          <rect x="66" y="42" width="20" height="28" fill="#b388ff" />
          <rect x="20" y="48" width="4" height="4" fill="#120826" />
          <rect x="28" y="48" width="4" height="4" fill="#120826" />
          <rect x="46" y="42" width="4" height="4" fill="#120826" />
          <rect x="54" y="42" width="4" height="4" fill="#120826" />
          <rect x="72" y="52" width="4" height="4" fill="#120826" />
          <rect x="80" y="52" width="4" height="4" fill="#120826" />
          <rect x="24" y="58" width="8" height="3" fill="#120826" />
          <rect x="48" y="54" width="8" height="3" fill="#120826" />
          <rect x="16" y="76" width="14" height="8" fill="#f3e9ff" />
          <rect x="70" y="76" width="14" height="8" fill="#f3e9ff" />
        </svg>
      );
    case "manager":
      return (
        <svg {...common}>
          <circle cx="50" cy="46" r="26" fill="#241040" stroke="#f5c542" strokeWidth="3" />
          <circle cx="50" cy="46" r="16" fill="none" stroke="#b388ff" strokeWidth="3" />
          <circle cx="50" cy="46" r="6" fill="#f5c542" />
          <path d="M78 30 q10 16 0 32" fill="none" stroke="#2ee6a8" strokeWidth="4" />
          <path d="M22 30 q-10 16 0 32" fill="none" stroke="#2ee6a8" strokeWidth="4" />
          <rect x="42" y="80" width="16" height="4" fill="#b9a8d9" />
        </svg>
      );
    case "marigold":
      return (
        <svg {...common}>
          <rect x="16" y="34" width="62" height="34" fill="none" stroke="#b9a8d9" strokeWidth="4" />
          <path d="M16 46 h62 M16 58 h62 M32 34 v34 M50 34 v34 M66 34 v34" stroke="#5b3a8c" strokeWidth="3" />
          <circle cx="30" cy="80" r="6" fill="#f5c542" />
          <circle cx="66" cy="80" r="6" fill="#f5c542" />
          <circle cx="40" cy="26" r="7" fill="#f5c542" />
          <circle cx="56" cy="22" r="7" fill="#ff8fb3" />
          <circle cx="48" cy="30" r="5" fill="#f3e9ff" />
          <rect x="36" y="50" width="26" height="10" fill="#f3e9ff" />
          <rect x="40" y="53" width="18" height="3" fill="#120826" />
        </svg>
      );
    case "praline":
      return (
        <svg {...common}>
          <path d="M28 88 v-34 a22 22 0 0 1 44 0 v34 l-7 -6 -7 6 -8 -6 -7 6 -8 -6 z" fill="#e9f4ff" opacity="0.92" />
          <rect x="34" y="22" width="32" height="12" fill="#f3e9ff" />
          <rect x="40" y="12" width="20" height="12" fill="#f3e9ff" />
          <circle cx="42" cy="52" r="3.5" fill="#120826" />
          <circle cx="58" cy="52" r="3.5" fill="#120826" />
          <path d="M44 62 q6 5 12 0" fill="none" stroke="#120826" strokeWidth="3" />
          <circle cx="50" cy="74" r="6" fill="#f5c542" />
        </svg>
      );
    case "vex":
      return (
        <svg {...common}>
          <rect x="10" y="10" width="80" height="14" fill="#3a2a5c" />
          <path d="M30 10 v14 M50 10 v14 M70 10 v14" stroke="#120826" strokeWidth="3" />
          <circle cx="50" cy="52" r="20" fill="#1d5c46" />
          <circle cx="42" cy="50" r="4" fill="#f5c542" />
          <circle cx="58" cy="50" r="4" fill="#f5c542" />
          <path d="M38 40 l8 4 M62 40 l-8 4" stroke="#120826" strokeWidth="3" />
          <rect x="60" y="64" width="18" height="24" fill="#f3e9ff" />
          <rect x="64" y="70" width="10" height="3" fill="#120826" />
          <rect x="64" y="76" width="10" height="3" fill="#120826" />
          <path d="M50 24 v8" stroke="#b9a8d9" strokeWidth="3" />
        </svg>
      );
    case "customer":
      return (
        <svg {...common}>
          <circle cx="50" cy="36" r="16" fill="#4a3577" />
          <path d="M24 88 q4 -26 26 -26 t26 26 z" fill="#4a3577" />
          <rect x="62" y="58" width="20" height="14" fill="#f5c542" />
          <text x="72" y="70" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#120826" fontFamily="monospace">?</text>
          <circle cx="44" cy="34" r="2.5" fill="#f3e9ff" />
          <circle cx="56" cy="34" r="2.5" fill="#f3e9ff" />
        </svg>
      );
    default: // "you" — the Glitch
      return (
        <svg {...common}>
          <path d="M50 10 q24 4 24 30 q0 10 -4 16 h-40 q-4 -6 -4 -16 q0 -26 24 -30z" fill="#5b3a8c" />
          <circle cx="50" cy="40" r="14" fill="#8a5a3b" />
          <path d="M36 34 q14 -12 28 0 q-2 -14 -14 -14 t-14 14z" fill="#1c1030" />
          <circle cx="45" cy="40" r="2" fill="#120826" />
          <circle cx="55" cy="40" r="2" fill="#120826" />
          <path d="M22 90 q4 -24 28 -24 t28 24z" fill="#241040" />
          <text x="50" y="84" textAnchor="middle" fontSize="16" fill="#f5c542">✦</text>
        </svg>
      );
  }
}

function Portrait({ id, talking }) {
  const sprite = SPRITE_PORTRAITS[id];
  return (
    <div className={`cog-ctx-portrait${talking ? " is-talking" : ""}`} key={id}>
      {sprite ? (
        <GameSprite sprite={sprite} className="cog-ctx-sprite" />
      ) : (
        <SvgPortrait id={id} />
      )}
    </div>
  );
}

// context: {
//   mode: "speaker" | "subject" | "activity" | "partner" | "pa",
//   portraitId, name, status, activity, location,
//   clockText, possibilities, taskText, sanityLabel, tierLabel
// }
export default function ContextPanel({ context }) {
  if (!context) return null;
  const c = context;
  const isSpeaker = c.mode === "speaker" || c.mode === "pa";
  const header = c.mode === "activity" ? "CAM 00 — YOU" : "CAM 00 — SUBJECT";
  return (
    <aside className={`cog-ctx mode-${c.mode}`} aria-label="Who you're talking to, or what you're doing">
      <p className="cog-ctx-head" aria-hidden="true">
        <span>{header}</span>
        <span className="cog-ctx-rec"><span className="cog-ctx-dot" />REC</span>
      </p>
      <div className="cog-ctx-body">
        <Portrait id={c.portraitId} talking={isSpeaker} />
        <div className="cog-ctx-text">
          {c.mode === "activity" ? (
            <>
              <p className="cog-ctx-activity">{c.activity}</p>
              <p className="cog-ctx-loc">{c.location}</p>
            </>
          ) : (
            <>
              <p className="cog-ctx-name">{c.name}</p>
              <p className="cog-ctx-status">{c.status}</p>
              <p className="cog-ctx-loc">{c.activity} · {c.location}</p>
            </>
          )}
        </div>
      </div>
      <div className="cog-ctx-shift" aria-label="Shift status">
        <span>🕙 {c.clockText}</span>
        <span>✦ {c.possibilities}/∞</span>
        <span>🧠 {c.sanityLabel}</span>
        {c.taskText && <span className="cog-ctx-task">⏰ {c.taskText}</span>}
      </div>
      {/* Phone one-liner (CSS swaps layouts) */}
      <p className="cog-ctx-strip-line" aria-hidden="true">
        {c.mode === "activity" ? c.activity : `${c.name} — ${c.activity}`}
      </p>
    </aside>
  );
}

// ----------------------------------------------------------
// Layout B (Mikachu's final vision, Dec 21, 2026): powers
// take the side column; characters pop up over the scene
// frame instead. SpeakerPopUp = portrait sprite at the
// scene edge with name plate + status line. ActivityCaption
// = "what you're doing" chip on the scene. Both overlay the
// scene (pointer-events none) so the height budget and
// prop clicks are untouched.
// ----------------------------------------------------------
export function SpeakerPopUp({ context }) {
  if (!context || context.mode === "activity") return null;
  const c = context;
  const talking = c.mode === "speaker" || c.mode === "pa";
  return (
    <div className={`cog-popup mode-${c.mode}`} aria-label={`Now talking: ${c.name}`}>
      <div className="cog-popup-frame">
        <Portrait id={c.portraitId} talking={talking} />
      </div>
      <div className="cog-popup-plate">
        <p className="cog-popup-name">{c.name}</p>
        <p className="cog-popup-status">{c.status}</p>
      </div>
    </div>
  );
}

export function ActivityCaption({ context }) {
  if (!context) return null;
  const c = context;
  return (
    <p className="cog-activity-caption" aria-label={`What you're doing: ${c.activity}, ${c.location}`}>
      <span aria-hidden="true">▶</span> {c.activity}
      <span className="cog-activity-loc"> · {c.location}</span>
    </p>
  );
}
