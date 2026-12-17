import { useEffect, useState } from "react";
import WindowFrame from "./WindowFrame.jsx";
import { RADIO } from "../data/locations.js";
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
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () => setTrack((t) => (t + 1) % NOW_PLAYING.length),
      4000
    );
    return () => clearInterval(id);
  }, [playing]);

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
              onClick={() => setPlaying((v) => !v)}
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
        </div>
      </WindowFrame>
    </div>
  );
}
