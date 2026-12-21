import { useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { LOCATIONS } from "../data/locations.js";
import LocationScene from "../components/LocationScene.jsx";
import {
  GrudgeExteriorArt,
  GrudgeLibraryArt,
  GrudgeReadingRoomArt,
  GrudgePortalAlcoveArt,
  GrudgeStacksArt,
} from "../components/scenes/SceneArt.jsx";
import { SCENES } from "../data/scenes.js";
import { bookHum } from "../audio/sound.js";
import "./GrudgeLibrary.css";

// The Grudge Library — Mikachu's school/library location.
// Phase 5: step inside — towering shelves, the portal, a
// reading table, and a quiet that whispers back.
// Phase 8: the library has rooms — Main Hall, Reading Room,
// Portal Alcove, and the Stacks (with a book that hums).
// Dec 17 expansion: you arrive OUTSIDE now — a wide exterior
// scene, deepened rooms (checkout card, dust motes, Ink's
// nook, portal glimpses, whispering shelves), and the hum
// gets louder. Mikachu is re-choosing the exterior's final
// look (cliff city vs plaza — the first pick was an
// accidental tap); the single config spot is GRUDGE_EXTERIOR
// in src/data/scenes.js, and both looks are built. When her
// real art is uploaded, set `image` on the location in
// src/data/locations.js ("/art/grudge-library.png") and it
// drops into the slot below.
const grudge = LOCATIONS.find((loc) => loc.path === "/grudge-library");
const scene = SCENES.grudgeLibrary;
const theme = scene.exteriorTheme || { variant: "cliff", portal: "blue" };

const ROOM_ART = {
  exterior: <GrudgeExteriorArt variant={theme.variant} portal={theme.portal} />,
  "main-hall": <GrudgeLibraryArt portal={theme.portal} />,
  "reading-room": <GrudgeReadingRoomArt />,
  "portal-alcove": <GrudgePortalAlcoveArt portal={theme.portal} />,
  stacks: <GrudgeStacksArt />,
};

export default function GrudgeLibrary() {
  const whisperRef = useRef(0);
  const humRef = useRef(0);
  const glimpseRef = useRef(0);

  const onAction = useCallback((action, hotspot) => {
    if (action === "whisper") {
      const body = scene.whispers[whisperRef.current % scene.whispers.length];
      whisperRef.current += 1;
      return { hotspotId: hotspot.id, title: "the library answers ✦", body };
    }
    if (action === "hum") {
      bookHum();
      const body = scene.hums[humRef.current % scene.hums.length];
      humRef.current += 1;
      return { hotspotId: hotspot.id, title: "the book hums ✦", body };
    }
    if (action === "glimpse") {
      bookHum();
      const body = scene.glimpses[glimpseRef.current % scene.glimpses.length];
      glimpseRef.current += 1;
      return { hotspotId: hotspot.id, title: "a glimpse ✦", body };
    }
    return null;
  }, []);

  return (
    <div className="grudge-page">
      <LocationScene scene={scene} onAction={onAction}>
        {(roomId) => ROOM_ART[roomId] || ROOM_ART["main-hall"]}
      </LocationScene>

      {grudge.image ? (
        <img
          src={grudge.image}
          alt="The Grudge Library"
          className="grudge-art"
        />
      ) : (
        <div className="grudge-art grudge-art-svg" aria-hidden="true">
          <GrudgeExteriorArt variant={theme.variant} portal={theme.portal} />
        </div>
      )}

      <h1>The Grudge Library</h1>
      <p className="grudge-tagline">
        school, library, and portal doors — mind how you enter, Glitch.
        choices matter here.
      </p>
      <p className="grudge-note">
        the rooms are open — poke around, Glitch. the exterior is getting
        its final face: Mikachu's choosing between two looks from her art,
        and her pick lands here. story still loading… she's writing what's
        on these shelves.
      </p>
      <p className="grudge-note">
        part of the{" "}
        <Link to="/hexchange" className="grudge-district-link">
          Hexchange District
        </Link>{" "}
        — mind the cobblestones on your way out.
      </p>
    </div>
  );
}
