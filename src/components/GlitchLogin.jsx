import { useState } from "react";
import {
  useSave,
  GLITCH_COLORS,
  GLITCH_SIGILS,
  colorById,
  cleanGlitchName,
} from "../save/SaveContext.jsx";
import { readyChime, iconBlip, uiClick } from "../audio/sound.js";

// The Glitch login: a name, a color, a sigil — that's the
// whole account system. Used by the startup sequence (first
// visit + welcome back) and by the profile overlay (edit /
// switch Glitch). Progress saves on this device.
export default function GlitchLogin({ mode = "create", onDone }) {
  const {
    save,
    profile,
    createProfile,
    continueProfile,
    updateProfile,
    resetSave,
  } = useSave();

  const [view, setView] = useState(mode); // create | returning | edit
  const [name, setName] = useState(profile?.name || "");
  const [color, setColor] = useState(profile?.color || "purple");
  const [sigil, setSigil] = useState(profile?.sigil || "☾");
  const [error, setError] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const discoveries =
    save.progress.worldDiscoveries.length +
    save.progress.sceneDiscoveries.length +
    save.progress.checkoutDiscoveries.length;
  const visited = save.progress.visitedLocations.length;

  function submit(e) {
    e.preventDefault();
    const clean = cleanGlitchName(name);
    if (!clean) {
      setError("the Mikaverse needs a name to save your story, Glitch.");
      return;
    }
    const ok =
      view === "edit"
        ? updateProfile({ name: clean, color, sigil })
        : createProfile({ name: clean, color, sigil });
    if (!ok) {
      setError("that name didn't stick — try another?");
      return;
    }
    readyChime();
    onDone?.(view === "edit" ? "saved" : "login");
  }

  function doContinue() {
    continueProfile();
    readyChime();
    onDone?.("continue");
  }

  function doReset() {
    resetSave();
    setName("");
    setColor("purple");
    setSigil("☾");
    setConfirmReset(false);
    setView("create");
    iconBlip();
  }

  if (view === "returning" && profile) {
    const c = colorById(profile.color);
    return (
      <div className="glitch-login">
        <div
          className="glitch-login-avatar"
          style={{ borderColor: c.accent, color: c.accent }}
          aria-hidden="true"
        >
          {profile.sigil}
        </div>
        <h2 className="glitch-login-title">Welcome back, {profile.name}</h2>
        <p className="glitch-login-note">
          your save is right where you left it — {discoveries} discoveries,{" "}
          {visited} places visited
          {save.progress.checkoutVisits > 0
            ? `, ${save.progress.checkoutVisits} trip${save.progress.checkoutVisits === 1 ? "" : "s"} into The Check Out`
            : ""}
          .
        </p>
        <button type="button" className="glitch-login-jackin" onClick={doContinue} autoFocus>
          ▶ CONTINUE
        </button>
        {confirmReset ? (
          <div className="glitch-login-confirm" role="alert">
            <p>
              new Glitch means wiping this device's save — {profile.name}'s
              progress goes with it. sure?
            </p>
            <div className="glitch-login-confirm-row">
              <button type="button" className="retro-btn is-danger" onClick={doReset}>
                wipe &amp; start fresh
              </button>
              <button
                type="button"
                className="retro-btn"
                onClick={() => { uiClick(); setConfirmReset(false); }}
              >
                keep {profile.name}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="glitch-login-switch"
            onClick={() => { uiClick(); setConfirmReset(true); }}
          >
            not you? new Glitch ▸
          </button>
        )}
      </div>
    );
  }

  const chosen = colorById(color);
  return (
    <form className="glitch-login" onSubmit={submit} noValidate>
      <h2 className="glitch-login-title">
        {view === "edit" ? "Your Glitch profile" : "Who's jacking in, Glitch?"}
      </h2>

      <div
        className="glitch-login-avatar is-preview"
        style={{ borderColor: chosen.accent, color: chosen.accent }}
        aria-hidden="true"
      >
        {sigil}
      </div>

      <label className="glitch-login-label" htmlFor="glitch-name">
        Glitch name
      </label>
      <input
        id="glitch-name"
        className="glitch-login-input"
        type="text"
        value={name}
        onChange={(e) => { setName(e.target.value); setError(""); }}
        placeholder="e.g. StarGlitch"
        maxLength={24}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        autoFocus
      />

      <fieldset className="glitch-login-fieldset">
        <legend className="glitch-login-label">Pick your color</legend>
        <div className="glitch-login-swatches">
          {GLITCH_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`glitch-login-swatch${color === c.id ? " is-chosen" : ""}`}
              style={{ background: c.swatch, borderColor: c.accent }}
              onClick={() => { iconBlip(); setColor(c.id); }}
              aria-pressed={color === c.id}
              aria-label={c.label}
              title={c.label}
            />
          ))}
        </div>
        <p className="glitch-login-chosen">{chosen.label}</p>
      </fieldset>

      <fieldset className="glitch-login-fieldset">
        <legend className="glitch-login-label">Pick your sigil</legend>
        <div className="glitch-login-sigils">
          {GLITCH_SIGILS.map((s) => (
            <button
              key={s}
              type="button"
              className={`glitch-login-sigil${sigil === s ? " is-chosen" : ""}`}
              style={sigil === s ? { borderColor: chosen.accent, color: chosen.accent } : undefined}
              onClick={() => { iconBlip(); setSigil(s); }}
              aria-pressed={sigil === s}
              aria-label={`Sigil ${s}`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      {error && (
        <p className="glitch-login-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="glitch-login-jackin">
        {view === "edit" ? "✦ SAVE PROFILE" : "▶ JACK IN"}
      </button>

      <p className="glitch-login-note">
        your progress saves on this device — no account, no password, just
        your Glitch name.
      </p>

      {view === "create" && (
        <button
          type="button"
          className="glitch-login-switch"
          onClick={() => { uiClick(); onDone?.("guest"); }}
        >
          look around first ▸
        </button>
      )}

      {view === "edit" &&
        (confirmReset ? (
          <div className="glitch-login-confirm" role="alert">
            <p>wipe this device's save and start as a new Glitch?</p>
            <div className="glitch-login-confirm-row">
              <button type="button" className="retro-btn is-danger" onClick={doReset}>
                wipe &amp; start fresh
              </button>
              <button
                type="button"
                className="retro-btn"
                onClick={() => { uiClick(); setConfirmReset(false); }}
              >
                keep my save
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="glitch-login-switch"
            onClick={() => { uiClick(); setConfirmReset(true); }}
          >
            not you? new Glitch ▸
          </button>
        ))}
    </form>
  );
}
