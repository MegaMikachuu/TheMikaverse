import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import LocationScene from "../../components/LocationScene.jsx";
import { RiftCafeArt } from "../../components/scenes/SceneArt.jsx";
import NoxEncounter from "../../components/cafe/NoxEncounter.jsx";
import CoffeeTarot from "../../components/cafe/CoffeeTarot.jsx";
import CafeOrder from "../../components/cafe/CafeOrder.jsx";
import { SCENES } from "../../data/scenes.js";
import { CAFE_MENU, loadCafeSave, writeCafeSave } from "../../data/riftCafe.js";
import { noxEntryGreeting, noxGreetingNode } from "../../data/noxCafe.js";
import { cafeMusic, cafeDoorChime } from "../../audio/cafeMusic.js";
import { uiClick, isAudioUnlocked, onUnlock } from "../../audio/sound.js";
import { useSave } from "../../save/SaveContext.jsx";
import { useMetVariants } from "../../variants/useMetVariants.js";
import "../../components/cafe/Cafe.css";

// Rift Café — candlelight, warm cups, the Rift humming under
// the floorboards. Sit a while, Glitch.
// Dec 22, 2026: NOX runs this café (Mikachu canon) — emo
// vampire, always singing, hosts open mic, serves + reads
// the coffee tarot. Regular Mika is NOT here yet (Mikachu:
// "just nox"); her VN code is dormant in CafeEncounter.jsx /
// riftCafe.js and must not be wired in without her say-so.

const HOTSPOT_ACTIONS = {
  menu: { action: "menu", actionLabel: "read the menu board" },
  counter: {
    action: "talk-nox",
    actionLabel: "talk to Nox at the counter 🦇",
    heading: "the counter ✦ Nox's counter",
    body: "steam, candlelight, and Nox floating behind the counter with her bass, singing the orders back. she runs this place, drinks the drama, and alchemizes whatever grief you carried in. cups refill when you're not looking — Rift magic, owner-approved.",
  },
  "corner-booth": {
    heading: "the corner booth ✦",
    body: "somebody carved initials into this table, then somebody else carved a tiny moon over them. romance, comedy, mystery — the district does all three. Nox hums past and pretends not to know whose initials those are. she knows.",
  },
};

export default function RiftCafe() {
  const momentRef = useRef(0);
  const [talkOpen, setTalkOpen] = useState(false);
  const [greeting, setGreeting] = useState("first-0");
  const [tarotOpen, setTarotOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const { save, updateRapport, recordRapportVisit } = useSave();
  const { meetVariant } = useMetVariants();

  const rapport = save?.progress?.rapport?.nox || null;
  const level = rapport?.level || 0;
  const glitchName = save?.profile?.name || "Glitch";

  const scene = useMemo(
    () => ({
      ...SCENES.riftCafe,
      hotspots: SCENES.riftCafe.hotspots.map((h) =>
        HOTSPOT_ACTIONS[h.id] ? { ...h, ...HOTSPOT_ACTIONS[h.id] } : h
      ),
    }),
    []
  );

  // Cozy jazz while you're here; ducks under 112.9 ON AIR,
  // obeys global mute. Starts on first gesture (autoplay
  // rules), stops when you leave the café. The door chime
  // rings once as you walk in (Mikachu, Dec 22, 2026) — on
  // entry if audio is awake, else on the first gesture.
  useEffect(() => {
    const kick = () => cafeMusic.start();
    cafeMusic.start();
    let chimed = false;
    const chime = () => {
      if (chimed) return;
      chimed = true;
      cafeDoorChime();
    };
    let offUnlock = null;
    if (isAudioUnlocked()) chime();
    else offUnlock = onUnlock(chime);
    window.addEventListener("pointerdown", kick);
    window.addEventListener("keydown", kick);
    return () => {
      window.removeEventListener("pointerdown", kick);
      window.removeEventListener("keydown", kick);
      offUnlock?.();
      cafeMusic.stop();
    };
  }, []);

  const openTalk = useCallback(
    (startNode) => {
      // Capture the greeting BEFORE stamping the visit, or a
      // first meeting would greet itself as a returning one.
      setGreeting(startNode || noxGreetingNode(rapport));
      recordRapportVisit("nox");
      meetVariant("nox"); // unseals her Codex People file
      setBannerDismissed(true);
      setTalkOpen(true);
    },
    [meetVariant, recordRapportVisit, rapport]
  );

  const onAction = useCallback(
    (action, hotspot) => {
      if (action === "sit") {
        const moment =
          SCENES.riftCafe.sitMoments[
            momentRef.current % SCENES.riftCafe.sitMoments.length
          ];
        momentRef.current += 1;
        return { hotspotId: hotspot.id, title: "you sit a while ✦", body: moment };
      }
      if (action === "talk-nox") openTalk();
      if (action === "tarot") setTarotOpen(true);
      if (action === "menu") setMenuOpen(true);
      return null;
    },
    [openTalk]
  );

  const gainAffinity = useCallback(
    (n) => {
      updateRapport("nox", (entry) => ({
        level: Math.min(10, (entry.level || 0) + n),
      }));
    },
    [updateRapport]
  );

  const recordPerformance = useCallback((vibe) => {
    const current = loadCafeSave();
    writeCafeSave({
      ...current,
      openMic: {
        performances: (current.openMic?.performances || 0) + 1,
        lastVibe: vibe,
      },
    });
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [menuOpen]);

  return (
    <div className="cafe-cozy">
      <LocationScene
        scene={scene}
        onAction={onAction}
        popupSuppressIds={["regular-mika", "nox"]}
      >
        <RiftCafeArt />
        <div className="cafe-cozy-glow" aria-hidden="true" />
      </LocationScene>

      {!bannerDismissed && !talkOpen && (
        <div className="cafe-nox-banner" role="group" aria-label="Nox greets you">
          <button
            type="button"
            className="cafe-nox-banner-main"
            onClick={() => { uiClick(); openTalk(); }}
          >
            <strong>Nox 🦇</strong> {noxEntryGreeting(rapport, glitchName)}
          </button>
          <button
            type="button"
            className="cafe-nox-banner-x"
            aria-label="Dismiss Nox's greeting"
            onClick={() => { uiClick(); setBannerDismissed(true); }}
          >
            ✕
          </button>
        </div>
      )}

      <div className="cafe-actions" role="group" aria-label="Rift Café things to do">
        <button type="button" className="cafe-btn is-nox" onClick={() => { uiClick(); openTalk(); }}>
          🦇 talk to Nox (she runs the place)
        </button>
        <button type="button" className="cafe-btn is-gold" onClick={() => { uiClick(); openTalk("openmic-0"); }}>
          🎤 open mic sign-up
        </button>
        <button type="button" className="cafe-btn" onClick={() => { uiClick(); setOrderOpen(true); }}>
          🧁 order at the counter
        </button>
        <button type="button" className="cafe-btn" onClick={() => { uiClick(); setTarotOpen(true); }}>
          ☕ coffee tarot (Nox reads)
        </button>
        <button type="button" className="cafe-btn" onClick={() => { uiClick(); setMenuOpen(true); }}>
          ✦ menu board
        </button>
      </div>

      <NoxEncounter
        open={talkOpen}
        startAt={greeting}
        level={level}
        used={rapport?.used || []}
        glitchName={glitchName}
        onClose={() => setTalkOpen(false)}
        onAffinity={gainAffinity}
        onTopicSeen={(id) =>
          updateRapport("nox", (entry) => ({
            used: (entry.used || []).includes(id)
              ? entry.used
              : [...(entry.used || []), id],
          }))
        }
        onOpenTarot={() => setTarotOpen(true)}
        onPerformed={recordPerformance}
      />

      <CafeOrder
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        onTriedNew={() => gainAffinity(1)}
      />

      <CoffeeTarot
        open={tarotOpen}
        glitchName={glitchName}
        onClose={() => setTarotOpen(false)}
      />

      {menuOpen && (
        <div className="cafe-menu-modal" role="dialog" aria-modal="true" aria-label="Rift Café menu board">
          <div className="cafe-vn-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <div className="cafe-menu-frame">
            <button
              type="button"
              className="cafe-vn-close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu board"
            >
              ✕
            </button>
            <h2 className="cafe-menu-title">RIFT CAFÉ ✦ menu</h2>
            <p className="cafe-menu-sub">
              chalk, starlight, and prices that change depending on how the Rift
              feels about you. drinks are made with memories; grief gets
              alchemized; drama gets drunk by the owner. refills are free. Nox
              sings the specials if you ask nicely. she sings them if you don't, too.
            </p>
            <ul className="cafe-menu-list">
              {CAFE_MENU.map((d) => (
                <li key={d.id} className="cafe-menu-item">
                  <div className="cafe-menu-item-top">
                    <span className="cafe-menu-item-name">{d.name}</span>
                    <span className="cafe-menu-item-price">{d.price}</span>
                  </div>
                  <p className="cafe-menu-item-blurb">{d.blurb}</p>
                </li>
              ))}
            </ul>
            <p className="cafe-menu-foot">
              footnote, page two: “the owner is a vampire. she drinks drama, not
              blood. tip her in compliments and good stories.” — management (Nox) 🦇
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
