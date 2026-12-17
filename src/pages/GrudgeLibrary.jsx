import { useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { LOCATIONS } from "../data/locations.js";
import LocationScene from "../components/LocationScene.jsx";
import {
  GrudgeLibraryArt,
  GrudgeReadingRoomArt,
  GrudgePortalAlcoveArt,
  GrudgeStacksArt,
} from "../components/scenes/SceneArt.jsx";
import { SCENES } from "../data/scenes.js";
import { bookHum } from "../audio/sound.js";
import "./GrudgeLibrary.css";

// The Grudge Library — Mikachu's school/library location.
// Phase 5: step inside — towering shelves, the purple portal,
// a reading table, and a quiet that whispers back.
// Phase 8: the library has rooms now — Main Hall, Reading
// Room, Portal Alcove, and the Stacks (with a book that
// hums). Her canon art is sent; she's choosing between two
// finalist looks (plaza portal vs cliff city). Until her
// pick is uploaded, the exterior art slot below shows a
// pixel placeholder. Set `image` on the location in
// src/data/locations.js and her art drops straight in.
const grudge = LOCATIONS.find((loc) => loc.path === "/grudge-library");
const scene = SCENES.grudgeLibrary;

const ROOM_ART = {
  "main-hall": <GrudgeLibraryArt />,
  "reading-room": <GrudgeReadingRoomArt />,
  "portal-alcove": <GrudgePortalAlcoveArt />,
  stacks: <GrudgeStacksArt />,
};

function LibraryPlaceholder() {
  return (
    <svg
      className="grudge-art"
      viewBox="0 0 520 300"
      role="img"
      aria-label="Pixel placeholder for The Grudge Library — castle with a glowing portal door"
    >
      <rect width="520" height="300" fill="#160833" />
      <g fill="#ffe9a8">
        <circle cx="60" cy="40" r="2.6" />
        <circle cx="150" cy="24" r="2" />
        <circle cx="330" cy="36" r="2.4" />
        <circle cx="450" cy="60" r="2" />
        <path d="M96 66l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <path d="M420 110l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
      </g>
      <path d="M84 30a30 30 0 11-14 44 36 36 0 0014-44z" fill="#ffd94d" />
      {/* castle */}
      <g>
        <rect x="170" y="120" width="180" height="130" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="3" />
        <rect x="150" y="90" width="40" height="160" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="3" />
        <rect x="330" y="90" width="40" height="160" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="3" />
        <path d="M144 90l26-26 26 26z" fill="#7b2ff7" />
        <path d="M324 90l26-26 26 26z" fill="#7b2ff7" />
        <path d="M196 120l64-34 64 34z" fill="#7b2ff7" />
        <g fill="#ffd94d">
          <rect x="164" y="116" width="12" height="16" />
          <rect x="344" y="116" width="12" height="16" />
          <rect x="206" y="140" width="14" height="18" />
          <rect x="300" y="140" width="14" height="18" />
          <rect x="253" y="128" width="14" height="18" fill="#ff4fd8" />
        </g>
        {/* portal door */}
        <path d="M238 250v-44a22 22 0 0144 0v44z" fill="#2ee6a8" opacity="0.85" />
        <path d="M246 250v-40a14 14 0 0128 0v40z" fill="#b98cff" opacity="0.9" />
        {/* giant open book */}
        <path d="M196 268c20-10 44-10 64 2 20-12 44-12 64-2v16c-20-9-44-9-64 2-20-11-44-11-64-2z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="3" />
        <path d="M260 270v16" stroke="#2a0a4a" strokeWidth="3" />
      </g>
      <rect y="250" width="520" height="50" fill="#12081f" />
      <rect x="120" y="258" width="280" height="8" fill="#3b1470" />
      <text
        x="260"
        y="292"
        textAnchor="middle"
        fontFamily="'VT323', monospace"
        fontSize="22"
        fill="#cdbcf0"
      >
        art loading… Mikachu's picking the final look
      </text>
    </svg>
  );
}

export default function GrudgeLibrary() {
  const whisperRef = useRef(0);
  const humRef = useRef(0);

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
        <LibraryPlaceholder />
      )}

      <h1>The Grudge Library</h1>
      <p className="grudge-tagline">
        school, library, and portal doors — mind how you enter, Glitch.
        choices matter here.
      </p>
      <p className="grudge-note">
        story loading… Mikachu's still writing this one. two finalist looks
        for this place are in the running; her pick lands here soon.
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
