import { useCallback, useRef } from "react";
import LocationScene from "../../components/LocationScene.jsx";
import { SpawnPlazaArt } from "../../components/scenes/SceneArt.jsx";
import { SCENES } from "../../data/scenes.js";
import { WORLD } from "../../data/locations.js";

// Spawn Point — the arrival plaza on the home window.
// The Portals doorway, the transmission orb, Chica on patrol.
const scene = SCENES.spawnPoint;

export default function SpawnScene() {
  const txRef = useRef(0);

  const onAction = useCallback((action, hotspot) => {
    if (action !== "transmission") return null;
    txRef.current += 1;
    const body =
      WORLD.transmissions[txRef.current % WORLD.transmissions.length];
    return { hotspotId: hotspot.id, title: "incoming transmission ✦", body };
  }, []);

  return (
    <LocationScene scene={scene} onAction={onAction}>
      <SpawnPlazaArt />
    </LocationScene>
  );
}
