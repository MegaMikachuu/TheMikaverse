import { Link } from "react-router-dom";
import PixelIcon from "../components/PixelIcon.jsx";
import LocationScene from "../components/LocationScene.jsx";
import { HexchangeStreetArt } from "../components/scenes/SceneArt.jsx";
import { HEXCHANGE, LOCATIONS } from "../data/locations.js";
import { SCENES } from "../data/scenes.js";
import "./Hexchange.css";

// Hexchange District — Official Canon (Archive v2.1).
// A shifting cobblestone shopping district. Phase 5: the
// street itself is a visual scene — crooked storefronts with
// glowing signs, the Grudge Library looming, The Check Out's
// neon corner. Click a door to step inside. The directory
// below keeps the district's records.
const grudge = LOCATIONS.find((loc) => loc.path === "/grudge-library");
const checkout = LOCATIONS.find((loc) => loc.path === "/check-out");

export default function Hexchange() {
  return (
    <div className="Hexchange">
      <LocationScene scene={SCENES.hexchange}>
        <HexchangeStreetArt />
      </LocationScene>

      <h1>Hexchange District</h1>
      <p className="hex-status">✦ {HEXCHANGE.status} ✦</p>
      <p className="hex-blurb">{HEXCHANGE.blurb}</p>
      <p className="hex-aesthetic">{HEXCHANGE.aesthetic}</p>

      <div className="hex-origin">
        <h2 className="hex-heading">the origin — Threadlight, the Seamwalker</h2>
        <p>{HEXCHANGE.origin}</p>
        <p className="hex-note">{HEXCHANGE.storyNote}</p>
      </div>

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
            {spot.path && (
              <Link to={spot.path} className="retro-btn is-gold hex-enter">
                step inside →
              </Link>
            )}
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
            {spot.staff && (
              <div className="hex-staff">
                <p className="hex-subhead">on staff</p>
                {spot.staff.map((member) => (
                  <p key={member.name} className="hex-staff-line">
                    <strong>{member.name}</strong> — {member.role}
                  </p>
                ))}
              </div>
            )}
            {spot.products && (
              <div className="hex-staff">
                <p className="hex-subhead">on the shelves</p>
                {spot.products.map((product) => (
                  <p key={product} className="hex-staff-line">
                    ✦ {product}
                  </p>
                ))}
              </div>
            )}
            {spot.path && (
              <Link to={spot.path} className="retro-btn is-gold hex-enter">
                step inside →
              </Link>
            )}
          </article>
        ))}
      </div>

      <Link to="/world3d" state={{ boot: true }} className="hex-world-link">
        ✦ walk the cobblestones in the world
      </Link>
    </div>
  );
}
