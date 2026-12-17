import { useEffect, useRef, useState } from "react";
import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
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
import Contact from "./pages/Contact.jsx";
import FeatureMe from "./pages/FeatureMe.jsx";
import Desktop from "./components/Desktop.jsx";
import WindowFrame from "./components/WindowFrame.jsx";
import Taskbar from "./components/Taskbar.jsx";
import RadioWindow from "./components/RadioWindow.jsx";
import { LOCATIONS, locationForPath } from "./components/locations.js";
import PixelIcon from "./components/PixelIcon.jsx";

import "./App.css";

// The Spawn Point welcome panel: quick-launch shortcuts under the home copy.
function WelcomePanel({ onOpenRadio }) {
  return (
    <div className="welcome-panel">
      <p className="welcome-panel-title">choose your location — choices matter here</p>
      <div className="welcome-grid">
        {LOCATIONS.filter((loc) => loc.path !== "/").map((loc) => (
          <Link key={loc.path} to={loc.path} className="welcome-btn">
            <PixelIcon glyph={loc.glyph} size={20} />
            {loc.label}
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

function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = locationForPath(pathname);

  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [radioOpen, setRadioOpen] = useState(false);
  const bodyRef = useRef(null);

  // Fresh window state on every location change; scroll content back to top.
  useEffect(() => {
    setMinimized(false);
    setMaximized(false);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [pathname]);

  return (
    <div className="os">
      <Stars />
      <Desktop onOpenRadio={() => setRadioOpen(true)} />

      {!minimized && (
        <div className="window-stage">
          <WindowFrame
            title={current.title}
            glyph={current.glyph}
            onClose={() => navigate("/")}
            onMinimize={() => setMinimized(true)}
            maximized={maximized}
            onToggleMax={() => setMaximized((v) => !v)}
            resetKey={pathname}
          >
            <div className="window-scroll" ref={bodyRef}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Home />
                      <WelcomePanel onOpenRadio={() => setRadioOpen(true)} />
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
                <Route path="/contact" element={<Contact />} />
                <Route path="/featureMe" element={<FeatureMe />} />
                <Route
                  path="*"
                  element={
                    <div className="not-found">
                      <h1>404 — lost in the rift</h1>
                      <p>
                        that location doesn't exist (yet). head back to the
                        Spawn Point, glitch.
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
        </div>
      )}

      {radioOpen && <RadioWindow onClose={() => setRadioOpen(false)} />}

      <Taskbar
        current={current}
        minimized={minimized}
        onToggleMinimize={() => setMinimized((v) => !v)}
        radioOpen={radioOpen}
        onOpenRadio={() => setRadioOpen(true)}
        onCloseRadio={() => setRadioOpen(false)}
      />
    </div>
  );
}

export default App;
