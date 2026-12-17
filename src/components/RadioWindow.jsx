import { useEffect, useState } from "react";
import WindowFrame from "./WindowFrame.jsx";
import { RADIO } from "../data/locations.js";
import { useSave } from "../save/SaveContext.jsx";
import { staticBurst, cassetteClick, radioLoop } from "../audio/sound.js";

const NOW_PLAYING = [
  "static & stardust",
  "dawn-fm daydreams",
  "mixtape static, side B",
  "moonlight over the rift",
  "glitch pop for night owls",
];

// Velvet Rift Radio Station, 112.9 FM — a little radio window.
// The "signal" is imaginary but immaculate; the mixtape kit is real.
export default function RadioWindow({ onClose, zIndex = 20, onFocus }) {
  const { save, setRadioState, addMixtapeDraft, removeMixtapeDraft } = useSave();
  // The save remembers the dial: reopening the radio resumes
  // tuned-in, on the track you left.
  const [playing, setPlaying] = useState(() => save.progress.radio.tuned);
  const [track, setTrack] = useState(
    () => save.progress.radio.track % NOW_PLAYING.length
  );
  const [draftTitle, setDraftTitle] = useState("");

  function togglePlaying() {
    const next = !playing;
    setPlaying(next);
    setRadioState({
      tuned: next,
      track,
      lastTunedAt: next ? new Date().toISOString() : save.progress.radio.lastTunedAt,
    });
  }

  function saveDraft(e) {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    cassetteClick();
    if (addMixtapeDraft(draftTitle, track)) setDraftTitle("");
  }

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () => setTrack((t) => (t + 1) % NOW_PLAYING.length),
      4000
    );
    return () => clearInterval(id);
  }, [playing]);

  // Persist the track quietly as it rotates (no save-blink
  // every four seconds — the dial just remembers).
  useEffect(() => {
    setRadioState({ track }, { pulse: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track]);

  // Tune in: static burst, then the lo-fi loop settles in.
  // Closing the window (unmount) stops the signal.
  useEffect(() => {
    if (playing) {
      staticBurst();
      const t = setTimeout(() => radioLoop.start(), 450);
      return () => {
        clearTimeout(t);
        radioLoop.stop();
      };
    }
    radioLoop.stop();
  }, [playing]);

  useEffect(() => () => radioLoop.stop(), []);

  return (
    <div className="radio-dock">
      <WindowFrame
        title={RADIO.title}
        glyph={RADIO.glyph}
        onClose={onClose}
        small
        zIndex={zIndex}
        onFocus={onFocus}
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
              ? `now playing: ${NOW_PLAYING[track]}`
              : "signal: imaginary but immaculate"}
          </p>

          <div className="radio-actions">
            <button
              type="button"
              className="retro-btn"
              onClick={togglePlaying}
              aria-pressed={playing}
            >
              {playing ? "❚❚ Pause" : "▶ Tune in"}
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
            your call. everything customizable, everything sendable.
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
