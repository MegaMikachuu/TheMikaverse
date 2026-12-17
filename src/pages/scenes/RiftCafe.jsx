import { useCallback, useRef } from "react";
import LocationScene from "../../components/LocationScene.jsx";
import { RiftCafeArt } from "../../components/scenes/SceneArt.jsx";
import { SCENES } from "../../data/scenes.js";

// Rift Café — candlelight, warm cups, the Rift humming under
// the floorboards. Sit a while, Glitch.
const scene = SCENES.riftCafe;

export default function RiftCafe() {
  const momentRef = useRef(0);

  const onAction = useCallback((action, hotspot) => {
    if (action !== "sit") return null;
    const moment = scene.sitMoments[momentRef.current % scene.sitMoments.length];
    momentRef.current += 1;
    return {
      hotspotId: hotspot.id,
      title: "you sit a while ✦",
      body: moment,
    };
  }, []);

  return (
    <LocationScene scene={scene} onAction={onAction}>
      <RiftCafeArt />
    </LocationScene>
  );
}
