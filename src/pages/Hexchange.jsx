import { Link } from "react-router-dom";
import PixelIcon from "../components/PixelIcon.jsx";
import { HEXCHANGE, LOCATIONS } from "../data/locations.js";
import "./Hexchange.css";

// Hexchange District — Official Canon (Archive v2.1).
// A shifting cobblestone shopping district. This window is
// the district directory; the world scene holds the streets.
const grudge = LOCATIONS.find((loc) => loc.path === "/grudge-library");
const checkout = LOCATIONS.find((loc) => loc.path === "/check-out");

export default function Hexchange() {
  return (
    <div className="Hexchange">
      <h1>Hexchange District</h1>
      <p className="hex-status">✦ {HEXCHANGE.status} ✦</p>
      <p className="hex-blurb">{HEXCHANGE.blurb}</p>

      <div className="hex-flagships">
        <Link to={checkout.path} className="hex-flagship is-checkout">
          <PixelIcon glyph="store" size={30} />
          <span>
            <strong>The Check Out</strong>
            <small>haunted corner store — come in, poke around</small>
          </span>
        </Link>
        <Link to={grudge.path} className="hex-flagship">
          <PixelIcon glyph="castle" size={30} />
          <span>
            <strong>The Grudge Library</strong>
            <small>school, library, portal doors</small>
          </span>
        </Link>
      </div>

      <h2 className="hex-heading">in the district</h2>
      <div className="hex-grid">
        {HEXCHANGE.spots.map((spot) => (
          <article key={spot.id} className="hex-card">
            <h3>
              <PixelIcon glyph={spot.glyph} size={20} /> {spot.name}
            </h3>
            <p className="hex-card-status">{spot.status}</p>
            <p>{spot.blurb}</p>
          </article>
        ))}
      </div>

      <h2 className="hex-heading">storefronts</h2>
      <div className="hex-grid">
        {HEXCHANGE.storefronts.map((spot) => (
          <article key={spot.id} className="hex-card is-storefront">
            <h3>
              <PixelIcon glyph={spot.glyph} size={20} /> {spot.name}
            </h3>
            <p className="hex-card-status">{spot.status}</p>
            <p>{spot.blurb}</p>
          </article>
        ))}
      </div>

      <p className="hex-note">{HEXCHANGE.storyNote}</p>
      <Link to="/world" state={{ boot: true }} className="hex-world-link">
        ✦ walk the cobblestones in the world
      </Link>
    </div>
  );
}
