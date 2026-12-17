import { useCallback, useRef } from "react";
import LocationScene from "../../components/LocationScene.jsx";
import { WitchHexArt } from "../../components/scenes/SceneArt.jsx";
import { SCENES } from "../../data/scenes.js";
import { chaChing } from "../../audio/sound.js";

// Witch Better Have My Hex — step inside the shop.
// Petty LaBelle floats, Hexa causes incidents, Snappy reads
// your aura credit score and gives unsolicited advice.
const scene = SCENES.witchHex;

export default function WitchHex() {
  const readingRef = useRef(0);

  const onAction = useCallback((action, hotspot) => {
    if (action !== "snappy") return null;
    chaChing();
    const reading =
      scene.snappyReadings[readingRef.current % scene.snappyReadings.length];
    readingRef.current += 1;
    return {
      hotspotId: hotspot.id,
      title: reading.score,
      body: reading.advice,
    };
  }, []);

  return (
    <LocationScene scene={scene} onAction={onAction}>
      <WitchHexArt />
    </LocationScene>
  );
}
