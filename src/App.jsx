import { useCallback, useEffect, useRef, useState, lazy, Suspense } from "react";
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Footer from "./components/Footer.jsx";
import Stars from "./components/Stars.jsx";
import Shop from "./pages/Shop.jsx";
import Codex from "./pages/Codex.jsx";
import StoryHub from "./pages/Storyhub.jsx";
import Lore from "./pages/Lore.jsx";
import Miko from "./pages/Miko.jsx";
import ADHD from "./pages/Adhd.jsx";
import Memorium from "./pages/Memorium.jsx";
import Contact from "./pages/Contact.jsx";
import FeatureMe from "./pages/FeatureMe.jsx";
import GrudgeLibrary from "./pages/GrudgeLibrary.jsx";
import Hexchange from "./pages/Hexchange.jsx";
import CheckOut from "./pages/CheckOut.jsx";
import CheckOutGame from "./pages/CheckOutGame.jsx";
import BookVibeCheck from "./pages/BookVibeCheck.jsx";
import GlitchSerpent from "./pages/GlitchSerpent.jsx";
import SnipsAndSpells from "./pages/SnipsAndSpells.jsx";
// Flat World.jsx is dormant (Dec 24, 2026: 3D is the only map) — kept, not deleted.
const World3D = lazy(() => import("./pages/World3D.jsx"));
import WitchHex from "./pages/scenes/WitchHex.jsx";
import RiftCafe from "./pages/scenes/RiftCafe.jsx";
import RadioStudio from "./pages/scenes/RadioStudio.jsx";
import SpawnScene from "./pages/scenes/SpawnScene.jsx";
import Desktop from "./components/Desktop.jsx";
import WindowFrame from "./components/WindowFrame.jsx";
import Taskbar from "./components/Taskbar.jsx";
import RadioWindow from "./components/RadioWindow.jsx";
// MikaverseMap.jsx (flat mini-map) dormant Dec 24, 2026 — Spawn links to the 3D map instead.
import { LOCATIONS, EXE, WORLD3D, locationForPath } from "./data/locations.js";
import PixelIcon from "./components/PixelIcon.jsx";
import StartupSequence from "./components/StartupSequence.jsx";
import GlitchLogin from "./components/GlitchLogin.jsx";
import SaveIndicator from "./components/SaveIndicator.jsx";
import { SaveProvider, useSave } from "./save/SaveContext.jsx";
import { unlockAudio, onUnlock, isMuted, mouseClick, windowOpen, iconBlip, uiClick } from "./audio/sound.js";
import { setPlaceTheme, clearPlaceTheme, themeForPath } from "./audio/placeMusic.js";

import "./App.css";

// Every location has a story: a blurb panel at the top of its window.
function StoryPanel({ current }) {
  return (
    <div className="story-panel">
      <p className="story-panel-where">
        <PixelIcon glyph={current.glyph} size={16} />
        location: {current.label}
      </p>
      <p className="story-panel-blurb">{current.blurb}</p>
      {current.path !== "/" && (
        <Link to="/world3d" className="story-panel-maplink" onClick={uiClick}>
          ← back to the map
        </Link>
      )}
    </div>
  );
}

// The Spawn Point welcome panel: Mikaverse.exe first, then quick-launch shortcuts.
function WelcomePanel({ onOpenRadio, onOpenProfile }) {
  const { profile, save } = useSave();
  const discoveries =
    save.progress.worldDiscoveries.length +
    save.progress.sceneDiscoveries.length +
    save.progress.checkoutDiscoveries.length;
  return (
    <div className="welcome-panel">
      {profile ? (
        <p className="welcome-panel-title">
          welcome back, {profile.sigil} {profile.name} — {discoveries}{" "}
          discoveries saved ✦
        </p>
      ) : (
        <p className="welcome-panel-title">choose your location — choices matter here</p>
      )}
      {!profile && (
        <button type="button" className="welcome-login-offer" onClick={onOpenProfile}>
          <PixelIcon glyph="id" size={20} />
          <span>
            new Glitch? set your name to save your progress
            <small>name + color + sigil — saves on this device</small>
          </span>
        </button>
      )}
      <Link to={EXE.path} state={{ boot: true }} className="welcome-exe welcome-world3d" onClick={iconBlip}>
        <PixelIcon glyph={EXE.glyph} size={26} />
        <span>
          {EXE.label} — walk the night world ☾
          <small>tiny planet, starry sky, Moon XVIII — the map, tap a building to enter</small>
        </span>
      </Link>
      <div className="welcome-grid">
        {LOCATIONS.filter((loc) => loc.path !== "/").map((loc) => (
          <Link key={loc.path} to={loc.path} className="welcome-btn" onClick={iconBlip}>
            <PixelIcon glyph={loc.glyph} size={20} />
            {loc.shortLabel || loc.label}
          </Link>
        ))}
        <button type="button" className="welcome-btn is-radio" onClick={onOpenRadio}>
          <PixelIcon glyph="radio" size={20} />
          Velvet Rift Radio 112.9 FM
        </button>
      </div>
      <p className="welcome-panel-note">
        psst — the windows drag. the Start menu works. go ahead, poke around.
      </p>
    </div>
  );
}

// The fullscreen corner button: one tap and the whole OS
// shell fills the screen. Esc (browser-native) or another
// tap brings it back; the glyph + pressed state mirror
// the browser's own fullscreen state.
function FullscreenButton({ isFullscreen, onToggle }) {
  return (
    <button
      type="button"
      className="fullscreen-btn"
      onClick={onToggle}
      aria-pressed={isFullscreen}
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      title={isFullscreen ? "Exit fullscreen (Esc)" : "Fullscreen (F)"}
    >
      <PixelIcon glyph={isFullscreen ? "fullscreenExit" : "fullscreen"} size={20} />
    </button>
  );
}

function DesktopShell({ onOpenProfile, onJackOut, musicEnabled }) {
  const { pathname } = useLocation();
  const current = locationForPath(pathname);
  const { recordVisit } = useSave();

  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  // Closed = the window is gone and the bare desktop shows.
  // (Close used to navigate("/") — but the Spawn Point IS "/",
  // so its X button navigated to itself and nothing happened.
  // Now close really closes; any navigation or icon click
  // brings the window back.)
  const [closed, setClosed] = useState(false);
  const [radioOpen, setRadioOpen] = useState(false);
  // Window stacking: clicking a window brings it to front.
  const [zOrder, setZOrder] = useState({ main: 10, radio: 20 });
  const bringToFront = (which) =>
    setZOrder((z) => ({ ...z, [which]: Math.max(z.main, z.radio) + 1 }));
  // Opening the radio focuses it, like any OS window.
  const openRadio = () => {
    setRadioOpen(true);
    bringToFront("radio");
  };
  const bodyRef = useRef(null);

  const openWindow = useCallback(() => {
    setClosed(false);
    setMinimized(false);
  }, []);
  const closeWindow = useCallback(() => setClosed(true), []);

  // Fullscreen mode: the browser owns the truth (Esc exits
  // natively); we mirror it for the button + Start item.
  // Where element fullscreen doesn't exist (iPhone Safari),
  // the corner button hides and the Start item says so.
  const [isFullscreen, setIsFullscreen] = useState(false);
  const fullscreenSupported =
    typeof document !== "undefined" &&
    Boolean(document.fullscreenEnabled && document.documentElement.requestFullscreen);
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const toggleFullscreen = useCallback(() => {
    if (!fullscreenSupported) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, [fullscreenSupported]);

  // F toggles fullscreen — never while typing, and never
  // while the startup front door owns the screen.
  useEffect(() => {
    function onKey(e) {
      if (e.key !== "f" && e.key !== "F") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector(".startup")) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      toggleFullscreen();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleFullscreen]);

  // Fresh window state on every location change; scroll content back to top.
  // A window-open blip marks the new window (skipped on first paint,
  // and silent until the first user gesture unlocks audio).
  const firstPathRef = useRef(true);
  useEffect(() => {
    setMinimized(false);
    setMaximized(false);
    setClosed(false);
    recordVisit(current.path);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
    if (firstPathRef.current) {
      firstPathRef.current = false;
    } else {
      windowOpen();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Esc closes the topmost window (backup for the X button).
  // Skips while typing, while the Start menu is open (it owns
  // its own Esc), and while the profile overlay is up.
  useEffect(() => {
    function onKey(e) {
      if (e.key !== "Escape") return;
      if (e.target.closest?.("input, textarea, select, .start-menu")) return;
      if (document.querySelector(".profile-overlay")) return;
      // The startup front door owns Esc while it's up.
      if (document.querySelector(".startup")) return;
      if (radioOpen && zOrder.radio > zOrder.main) {
        setRadioOpen(false);
      } else if (!closed) {
        setClosed(true);
      } else if (radioOpen) {
        setRadioOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [radioOpen, closed, zOrder]);

  // Place music (Dec 22, 2026): everywhere has its own
  // music. The conductor crossfades per route; a closed or
  // minimized window means the bare desktop, which has its
  // own theme. Places with their own music (Grudge, Café,
  // Check Out) map to null — silence from the conductor, no
  // stacking. Held silent while the startup front door owns
  // the screen so the dial-up is heard clean.
  useEffect(() => {
    if (!musicEnabled) {
      clearPlaceTheme("desktop-shell");
      return;
    }
    setPlaceTheme(
      closed || minimized ? "desktop" : themeForPath(pathname),
      "desktop-shell"
    );
  }, [pathname, closed, minimized, musicEnabled]);
  useEffect(() => () => clearPlaceTheme("desktop-shell"), []);

  const hasOpenWindow = (!closed && !minimized) || radioOpen;
  return (
    <div className={`os${hasOpenWindow ? " has-open-window" : ""}`}>
      <Stars />
      <Desktop onOpenWindow={openWindow} onOpenProfile={onOpenProfile} />

      <div className="window-stage">
        <WindowFrame
          title={current.title}
          glyph={current.glyph}
          onClose={closeWindow}
          onMinimize={() => setMinimized(true)}
          maximized={maximized}
          onToggleMax={() => setMaximized((v) => !v)}
          resetKey={pathname}
          hidden={minimized || closed}
          zIndex={zOrder.main}
          onFocus={() => bringToFront("main")}
          focused={zOrder.main >= zOrder.radio}
        >
            <div className="window-scroll" key={pathname} ref={bodyRef}>
              <StoryPanel current={current} />
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <SpawnScene />
                      <Home />
                      <Link to={WORLD3D.path} className="welcome-world3d" onClick={iconBlip}>
                        <PixelIcon glyph={WORLD3D.glyph} size={26} />
                        <span>
                          Mikaverse Map — Hexchange 3D ☾
                          <small>walk the night world — every place lives on the tiny planet</small>
                        </span>
                      </Link>
                      <WelcomePanel
                        onOpenRadio={openRadio}
                        onOpenProfile={onOpenProfile}
                      />
                    </>
                  }
                />
                <Route path="/about" element={<About />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/codex" element={<Codex />} />
                <Route path="/storyhub" element={<StoryHub />} />
                <Route path="/lore" element={<Lore />} />
                <Route path="/miko" element={<Miko />} />
                <Route path="/adhd" element={<ADHD />} />
                <Route path="/memorium" element={<Memorium />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/featureMe" element={<FeatureMe />} />
                <Route path="/grudge-library" element={<GrudgeLibrary />} />
                <Route path="/hexchange" element={<Hexchange />} />
                <Route path="/hexchange/witch-better-have-my-hex" element={<WitchHex />} />
                <Route path="/hexchange/rift-cafe" element={<RiftCafe />} />
                <Route path="/radio" element={<RadioStudio />} />
                <Route path="/check-out" element={<CheckOut />} />
                <Route path="/apps/the-check-out" element={<CheckOutGame />} />
                <Route path="/apps/book-vibe-check" element={<BookVibeCheck />} />
                <Route path="/apps/glitch-serpent" element={<GlitchSerpent />} />
                <Route path="/apps/snips-and-spells" element={<SnipsAndSpells />} />
                <Route
                  path="*"
                  element={
                    <div className="not-found">
                      <h1>404 — lost in the rift</h1>
                      <p>
                        that location doesn't exist (yet). head back to the
                        Spawn Point, Glitch.
                      </p>
                      <Link to="/" className="retro-btn">
                        Back to Spawn Point
                      </Link>
                    </div>
                  }
                />
              </Routes>
              <Footer />
            </div>
        </WindowFrame>

        {radioOpen && (
          <RadioWindow
            onClose={() => setRadioOpen(false)}
            zIndex={zOrder.radio}
            onFocus={() => bringToFront("radio")}
            focused={zOrder.radio > zOrder.main}
          />
        )}
      </div>

      {fullscreenSupported && (
        <FullscreenButton isFullscreen={isFullscreen} onToggle={toggleFullscreen} />
      )}

      <Taskbar
        current={current}
        minimized={minimized}
        closed={closed}
        onToggleMinimize={() => setMinimized((v) => !v)}
        onOpenWindow={openWindow}
        onCloseWindow={closeWindow}
        mainActive={!closed && !minimized && zOrder.main >= zOrder.radio}
        radioOpen={radioOpen}
        radioActive={radioOpen && zOrder.radio > zOrder.main}
        onOpenRadio={openRadio}
        onFocusRadio={() => bringToFront("radio")}
        onCloseRadio={() => setRadioOpen(false)}
        onOpenProfile={onOpenProfile}
        onJackOut={onJackOut}
        isFullscreen={isFullscreen}
        fullscreenSupported={fullscreenSupported}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}

// The desktop is the beginning — Mikaverse.exe opens the world beyond it.
// Startup is the front door (Dec 21, 2026): landing on "/"
// runs power → BIOS → dial-up → login → matrix rain →
// desktop. Deep links (/apps/…, /grudge-library, /codex…)
// are never gated — no startup at all.
function AppInner() {
  const [soundToast, setSoundToast] = useState(false);
  const [startupDone, setStartupDone] = useState(false);
  // "Jack out" (Start menu) re-runs the full startup sequence.
  const [startupRun, setStartupRun] = useState(0);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { hasProfile } = useSave();
  const initialPathRef = useRef(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const startupArmed = startupRun > 0 || initialPathRef.current === "/";

  // The World lives outside the desktop shell; its theme is
  // conducted here. Owner tags keep the two shells' handoffs
  // from killing each other's music mid-crossfade.
  useEffect(() => {
    if (pathname === "/world3d") setPlaceTheme("world", "world-shell");
    else clearPlaceTheme("world-shell");
  }, [pathname]);

  const jackOut = useCallback(() => {
    navigate("/");
    setStartupRun((r) => r + 1);
    setStartupDone(false);
  }, [navigate]);

  const openProfile = useCallback(() => setProfileOpen(true), []);
  const closeProfile = useCallback(() => setProfileOpen(false), []);

  useEffect(() => {
    if (!profileOpen) return;
    function onKey(e) {
      if (e.key === "Escape") closeProfile();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [profileOpen, closeProfile]);

  // Browsers require a user gesture before audio; unlock on the
  // first pointer/key interaction anywhere in the app. Every
  // press on an interactive element also gets the mechanical
  // mouse click — the desktop's heartbeat — so no button or
  // link anywhere in the OS is ever silent.
  useEffect(() => {
    const unlock = () => unlockAudio();
    let lastClickAt = 0;
    const onPointerDown = (e) => {
      unlockAudio();
      const interactive = e.target.closest(
        'a, button, [role="button"], input, select, textarea, label'
      );
      if (!interactive) return;
      const now = performance.now();
      if (now - lastClickAt < 70) return; // one click per press
      lastClickAt = now;
      mouseClick();
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", unlock);
    const offUnlock = onUnlock(() => {
      if (isMuted()) return;
      setSoundToast(true);
    });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", unlock);
      offUnlock();
    };
  }, []);

  useEffect(() => {
    if (!soundToast) return;
    const t = setTimeout(() => setSoundToast(false), 2600);
    return () => clearTimeout(t);
  }, [soundToast]);

  return (
    <>
      <Routes>
        <Route path="/world" element={<Navigate to="/world3d" replace />} />
        <Route path="/world3d" element={<Suspense fallback={null}><World3D /></Suspense>} />
        {/* The Codex holds the citizen census at /codex
            (Dec 21, 2026); /citadel redirects there. */}
        <Route path="/citadel" element={<Navigate to="/codex" replace />} />
        <Route
          path="*"
          element={
            <DesktopShell
              onOpenProfile={openProfile}
              onJackOut={jackOut}
              musicEnabled={!startupArmed || startupDone}
            />
          }
        />
      </Routes>

      {startupArmed && !startupDone && (
        <StartupSequence
          key={startupRun}
          onDone={() => setStartupDone(true)}
        />
      )}

      {profileOpen && (
        <div
          className="profile-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Glitch profile"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) closeProfile();
          }}
        >
          <div className="profile-overlay-card">
            <button
              type="button"
              className="profile-overlay-close"
              onClick={closeProfile}
            >
              close ×
            </button>
            <GlitchLogin
              mode={hasProfile ? "edit" : "create"}
              onDone={closeProfile}
            />
          </div>
        </div>
      )}

      <SaveIndicator />

      {soundToast && (
        <div className="sound-toast" role="status">
          ♪ sound on — click around, Glitch
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <SaveProvider>
      <AppInner />
    </SaveProvider>
  );
}
