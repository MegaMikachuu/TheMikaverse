import { useCallback, useEffect, useRef, useState } from "react";
import LocationScene from "../../components/LocationScene.jsx";
import { RadioStudioArt } from "../../components/scenes/SceneArt.jsx";
import { SCENES } from "../../data/scenes.js";
import { staticBurst, cassetteClick, radioLoop } from "../../audio/sound.js";

// Velvet Rift Radio 112.9 FM — the studio itself.
// Tune in (static → lo-fi loop), poke the mixtape desk,
// read the room. The mini radio window still exists for
// quick tuning from the desktop/taskbar.
const scene = SCENES.radioStudio;

const NOW_PLAYING = [
  "static & stardust",
  "dawn-fm daydreams",
  "mixtape static, side B",
  "moonlight over the rift",
  "glitch pop for night owls",
];

export default function RadioStudio() {
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);
  const mixRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () => setTrack((t) => (t + 1) % NOW_PLAYING.length),
      4000
    );
    return () => clearInterval(id);
  }, [playing]);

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

  const onAction = useCallback(
    (action, hotspot) => {
      if (action === "tune") {
        setPlaying((v) => !v);
        return {
          hotspotId: hotspot.id,
          title: playing ? "signal paused" : "112.9 — you're tuned in ✦",
          body: playing
            ? "the Rift goes quiet, but it doesn't go anywhere. tune back in whenever, Glitch."
            : `now playing: ${NOW_PLAYING[track]}. static first, then the loop settles in — that's how the Velvet Rift says hello.`,
        };
      }
      if (action === "mixtape") {
        cassetteClick();
        const sides = [
          "side A: the story. you write the tracklist like a letter — opener first, the one that says it without saying it third.",
          "side B: the truth. sharpie on the label, your handwriting, no take-backs. that's the whole point of a mixtape.",
          "you press record. somewhere out there, a friend is about to hear exactly the song they needed. send it when it's ready.",
        ];
        const body = sides[mixRef.current % sides.length];
        mixRef.current += 1;
        return { hotspotId: hotspot.id, title: "mixtape in progress ✦", body };
      }
      return null;
    },
    [playing, track]
  );

  return (
    <>
      <LocationScene
        scene={scene}
        onAction={onAction}
        actionState={{ tune: playing }}
      >
        <RadioStudioArt playing={playing} />
      </LocationScene>
      <p className="scene-dialogue-hint" role="status">
        {playing
          ? `♪ now playing: ${NOW_PLAYING[track]} — VRFM 112.9`
          : "the ON AIR sign is waiting on you, Glitch — poke it or the turntable to tune in"}
      </p>
    </>
  );
}
