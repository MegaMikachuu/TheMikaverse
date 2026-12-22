import { useCallback, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LOCATIONS } from "../data/locations.js";
import LocationScene from "../components/LocationScene.jsx";
import {
  GrudgeExteriorArt,
  GrudgeLibraryArt,
  GrudgePenthouseArt,
  GrudgeReadingRoomArt,
  GrudgePortalAlcoveArt,
  GrudgeShiftingArt,
  GrudgeStacksArt,
} from "../components/scenes/SceneArt.jsx";
import {
  GRUDGE_PENTHOUSE_ROOM,
  SCENES,
  shiftingVariantForDate,
} from "../data/scenes.js";
import { bookHum } from "../audio/sound.js";
import { useSave } from "../save/SaveContext.jsx";
import InkEncounter from "../components/ink/InkEncounter.jsx";
import "./GrudgeLibrary.css";

// The Grudge Library — Mikachu's school/library location.
// Phase 5: step inside — towering shelves, the portal, a
// reading table, and a quiet that whispers back.
// Phase 8: the library has rooms — Main Hall, Reading Room,
// Portal Alcove, and the Stacks (with a book that hums).
// Dec 17 expansion: you arrive OUTSIDE now — a wide exterior
// scene, deepened rooms (checkout card, dust motes, Ink's
// nook, portal glimpses, whispering shelves), and the hum
// gets louder. Mikachu chose the plaza + purple portal look
// (Dec 21, 2026); the single config spot is GRUDGE_EXTERIOR
// in src/data/scenes.js. When her real art is uploaded, set
// `image` on the location in src/data/locations.js
// ("/art/grudge-library.png") and it drops into the slot.
// Dec 21 Ink build: Ink is talkable (VN encounter), her
// penthouse unlocks with affinity, one room shifts daily,
// and untranslatable-book beings ask for help.
const grudge = LOCATIONS.find((loc) => loc.path === "/grudge-library");
const baseScene = SCENES.grudgeLibrary;
const theme = baseScene.exteriorTheme || { variant: "plaza", portal: "purple" };

// Ink is at her nook most days; some days the note is there
// instead. Deterministic per date; regulars (affinity 3+)
// find her home more often.
function inkAtNookToday(ink) {
  const d = new Date();
  const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}-ink`;
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return ink.affinity >= 3 ? h % 4 !== 0 : h % 3 !== 0;
}

export default function GrudgeLibrary() {
  const whisperRef = useRef(0);
  const humRef = useRef(0);
  const glimpseRef = useRef(0);
  const { save, updateInk, profile } = useSave();
  const ink = save.progress.ink;
  const navigate = useNavigate();
  const [vn, setVn] = useState({ open: false, startAt: "hello-1" });
  const [roomId, setRoomId] = useState(baseScene.startRoom || "exterior");

  const shifting = useMemo(() => shiftingVariantForDate(), []);
  const inkHome = inkAtNookToday(ink);

  const scene = useMemo(() => {
    const shiftingRoom = {
      id: "shifting",
      name: shifting.name,
      glyph: "door",
      width: 1120,
      intro: shifting.intro,
      hotspots: [
        ...shifting.hotspots,
        {
          id: "shifting-door-back",
          label: "back to the Main Hall",
          glyph: "door",
          x: 93,
          y: 72,
          heading: "the Main Hall doorway ✦",
          body: "back through the door that wasn't here yesterday. tomorrow it may grow something else. the library keeps its own schedule.",
          room: "main-hall",
          roomLabel: "return to the Main Hall",
          discovery: false,
        },
      ],
    };
    const rooms = baseScene.rooms.map((room) => {
      if (room.id !== "reading-room") return room;
      return {
        ...room,
        hotspots: room.hotspots.map((h) => {
          if (h.id !== "ink-nook") return h;
          if (inkHome) {
            return {
              ...h,
              body: "Ink is here — glasses glinting in the lamplight, a book open, a drink steaming at her elbow. she looks up and does the small startled thing she does, then smiles like the shelves taught her how. (they did.)",
            };
          }
          return { ...h, action: undefined, actionLabel: undefined };
        }),
      };
    });
    rooms.push(shiftingRoom);
    if (ink.penthouseUnlocked) rooms.push(GRUDGE_PENTHOUSE_ROOM);
    return { ...baseScene, rooms };
  }, [shifting, inkHome, ink.penthouseUnlocked]);

  const roomArt = useMemo(
    () => ({
      exterior: <GrudgeExteriorArt variant={theme.variant} portal={theme.portal} />,
      "main-hall": <GrudgeLibraryArt portal={theme.portal} />,
      "reading-room": <GrudgeReadingRoomArt inkPresent={inkHome} />,
      "portal-alcove": <GrudgePortalAlcoveArt portal={theme.portal} />,
      stacks: <GrudgeStacksArt />,
      shifting: <GrudgeShiftingArt variant={shifting.id} />,
      penthouse: <GrudgePenthouseArt portal={theme.portal} />,
    }),
    [inkHome, shifting.id]
  );

  const openVn = useCallback(
    (startAt) => {
      setVn({ open: true, startAt });
      if (!ink.met) updateInk({ met: true });
    },
    [ink.met, updateInk]
  );

  const onAction = useCallback(
    (action, hotspot) => {
      if (action === "whisper") {
        const body = baseScene.whispers[whisperRef.current % baseScene.whispers.length];
        whisperRef.current += 1;
        return { hotspotId: hotspot.id, title: "the library answers ✦", body };
      }
      if (action === "hum") {
        bookHum();
        const body = baseScene.hums[humRef.current % baseScene.hums.length];
        humRef.current += 1;
        return { hotspotId: hotspot.id, title: "the book hums ✦", body };
      }
      if (action === "glimpse") {
        bookHum();
        const body = baseScene.glimpses[glimpseRef.current % baseScene.glimpses.length];
        glimpseRef.current += 1;
        return { hotspotId: hotspot.id, title: "a glimpse ✦", body };
      }
      if (action === "ink-talk") {
        openVn(ink.met ? "hello-1" : "first-1");
        return null;
      }
      if (action === "glyph-tall" || action === "glyph-small") {
        openVn(action);
        return null;
      }
      return null;
    },
    [ink.met, openVn]
  );

  // The VN wins over the ambient Ink pop-up: suppress the
  // host's Ink while the VN is open, in the Reading Room
  // (she's at her nook), and in the Main Hall until the VN
  // first meeting has happened.
  const popupSuppressIds = useMemo(() => {
    if (vn.open || roomId === "reading-room" || (roomId === "main-hall" && !ink.met)) {
      return ["ink"];
    }
    return [];
  }, [vn.open, roomId, ink.met]);

  const handleRoomChange = useCallback(
    (id) => {
      setRoomId(id);
      if (id === "penthouse" && !ink.topicsSeen.includes("penthouse-hello")) {
        updateInk((prev) => ({ topicsSeen: [...prev.topicsSeen, "penthouse-hello"] }));
        setVn({ open: true, startAt: "penthouse-hello" });
      }
    },
    [ink.topicsSeen, updateInk]
  );

  return (
    <div className="grudge-page">
      <LocationScene
        scene={scene}
        onAction={onAction}
        onRoomChange={handleRoomChange}
        popupSuppressIds={popupSuppressIds}
        dialogueHidden={vn.open}
      >
        {(id) => roomArt[id] || roomArt["main-hall"]}
      </LocationScene>

      <InkEncounter
        open={vn.open}
        startAt={vn.startAt}
        ink={ink}
        glitchName={profile?.name}
        onClose={() => setVn((v) => ({ ...v, open: false }))}
        onAffinity={(n) =>
          updateInk((prev) => ({ affinity: Math.min(10, prev.affinity + n) }))
        }
        onTopicSeen={(id) =>
          updateInk((prev) => ({
            topicsSeen: prev.topicsSeen.includes(id) ? prev.topicsSeen : [...prev.topicsSeen, id],
          }))
        }
        onUnlockPenthouse={() => updateInk({ penthouseUnlocked: true })}
        onGift={() => updateInk({ gift: true })}
        onGlyphSolved={(id) =>
          updateInk((prev) => ({
            glyphSolved: prev.glyphSolved.includes(id) ? prev.glyphSolved : [...prev.glyphSolved, id],
          }))
        }
        onGotoVibeCheck={() => navigate("/apps/book-vibe-check")}
      />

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
        the rooms are open — poke around, Glitch. Ink runs the place; she's
        shy, she's brilliant, and the shelves adore her. mind the door that
        wasn't here yesterday. story still loading… she's writing what's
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
