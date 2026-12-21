import { useState } from "react";
import WindowFrame from "./WindowFrame.jsx";
import { RADIO } from "../data/locations.js";
import { useSave } from "../save/SaveContext.jsx";
import { cassetteClick, RADIO_TRACKS } from "../audio/sound.js";
import { useRadio } from "../audio/useRadio.js";

const NOW_PLAYING = RADIO_TRACKS;

// Velvet Rift Radio Station, 112.9 FM — a little radio window.
// Phase 8: this dial flips the same ON AIR sign as the
// studio. The signal keeps playing while the Glitch explores
// the whole site — closing this window does NOT stop it.
export default function RadioWindow({ onClose, zIndex = 20, onFocus, focused = true }) {
  const { save, addMixtapeDraft, removeMixtapeDraft } = useSave();
  const { onAir: playing, track, toggleOnAir } = useRadio();
  const [draftTitle, setDraftTitle] = useState("");

  function saveDraft(e) {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    cassetteClick();
    if (addMixtapeDraft(draftTitle, track)) setDraftTitle("");
  }

  return (
    <div className="radio-dock">
      <WindowFrame
        title={RADIO.title}
        glyph={RADIO.glyph}
        onClose={onClose}
        small
        zIndex={zIndex}
        onFocus={onFocus}
        focused={focused}
      >
        <div className="radio">
          <p className="radio-name">VELVET RIFT RADIO</p>
          <p className="radio-callsign">VRFM · The Velvet Rift / The Void</p>
          <p className="radio-freq">112.9 FM</p>

          <div className="radio-dial" aria-hidden="true">
            <span>88</span>
            <span>96</span>
            <span>104</span>
            <span className="is-tuned">112.9</span>
            <span>118</span>
          </div>

          <div
            className={`radio-eq${playing ? " is-playing" : ""}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <p className="radio-now" role="status">
            {playing
              ? `ON AIR — now playing: ${NOW_PLAYING[track]}`
              : "signal: imaginary but immaculate"}
          </p>

          <div className="radio-actions">
            <button
              type="button"
              className="retro-btn"
              onClick={toggleOnAir}
              aria-pressed={playing}
            >
              {playing ? "❚❚ Flip sign off" : "▶ Flip ON AIR on"}
            </button>
            <a
              className="retro-btn is-gold"
              href={RADIO.kitUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={cassetteClick}
            >
              Get the Mixtape Kit
            </a>
          </div>

          <p className="radio-note">
            make a friend an old-school mixtape — CD with sharpie, cassette,
            your call. everything customizable, everything sendable. and
            while the sign's ON AIR, the lo-fi travels with you — closing
            this window won't stop it. flip the sign off here or tap the
            112.9 chip in the taskbar.
          </p>

          <form className="radio-draft" onSubmit={saveDraft}>
            <label className="radio-draft-label" htmlFor="mixtape-draft-title">
              name a mixtape draft
            </label>
            <div className="radio-draft-row">
              <input
                id="mixtape-draft-title"
                className="radio-draft-input"
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="for the drive home…"
                maxLength={40}
                autoComplete="off"
              />
              <button type="submit" className="retro-btn">
                save draft
              </button>
            </div>
          </form>

          {save.progress.mixtapeDrafts.length > 0 && (
            <ul className="radio-drafts" aria-label="Saved mixtape drafts">
              {save.progress.mixtapeDrafts.slice(0, 3).map((draft) => (
                <li key={draft.id} className="radio-draft-item">
                  <span>
                    ✦ {draft.title}
                    <small>side A: {NOW_PLAYING[draft.track % NOW_PLAYING.length]}</small>
                  </span>
                  <button
                    type="button"
                    className="radio-draft-remove"
                    onClick={() => removeMixtapeDraft(draft.id)}
                    aria-label={`Delete mixtape draft ${draft.title}`}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </WindowFrame>
    </div>
  );
}
