import { useCallback, useRef } from "react";
import LocationScene from "../../components/LocationScene.jsx";
import { RadioStudioArt } from "../../components/scenes/SceneArt.jsx";
import { SCENES } from "../../data/scenes.js";
import { cassetteClick } from "../../audio/sound.js";
import { useRadio } from "../../audio/useRadio.js";

// Velvet Rift Radio 112.9 FM — the studio itself.
// Phase 8: the ON AIR sign is a real switch. Flip it on and
// the lo-fi (now with bass) follows the Glitch everywhere —
// desktop, world, scenes, The Check Out — until they flip it
// off here, in the mini radio, or on the taskbar/HUD chip.
const scene = SCENES.radioStudio;

export default function RadioStudio() {
  const { onAir, trackName, toggleOnAir } = useRadio();
  const mixRef = useRef(0);

  const onAction = useCallback(
    (action, hotspot) => {
      if (action === "tune") {
        toggleOnAir();
        return {
          hotspotId: hotspot.id,
          title: onAir ? "ON AIR sign: off" : "112.9 — ON AIR ✦",
          body: onAir
            ? "the sign goes dark and the Rift goes quiet — but it doesn't go anywhere. flip it back on whenever, Glitch."
            : `now playing: ${trackName}. static first, then the loop settles in with the bass under it — and it stays with you while you explore. flip the sign off here, or tap the 112.9 chip in the taskbar.`,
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
    [onAir, trackName, toggleOnAir]
  );

  return (
    <>
      <LocationScene
        scene={scene}
        onAction={onAction}
        actionState={{ tune: onAir }}
      >
        <RadioStudioArt playing={onAir} />
      </LocationScene>
      <p className="scene-dialogue-hint" role="status">
        {onAir
          ? `♪ ON AIR — now playing: ${trackName} · VRFM 112.9 (it travels with you; flip the sign to stop)`
          : "the ON AIR sign is dark, Glitch — flip it on and the lo-fi follows you everywhere"}
      </p>
    </>
  );
}
