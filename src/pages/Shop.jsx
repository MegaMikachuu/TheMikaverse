import ChaosShopLogo from "../components/ChaosShopLogo.jsx";
import CharacterSpotlight from "../components/CharacterSpotlight.jsx";
import LocationScene from "../components/LocationScene.jsx";
import { ChaosShopArt } from "../components/scenes/SceneArt.jsx";
import { LOCATIONS, CHARACTERS } from "../data/locations.js";
import { SCENES } from "../data/scenes.js";
import { KAT_REAL_PAGE_URL } from "../data/snipsAndSpells.js";
import "./Shop.css";

// Mikachu's Cosmic Chaos Shop of Wonders.
// Phase 5: step inside — storm cloud over the counter, Kat
// the Money Witch, Zion and Romeo on duty, wonder shelves
// and the book corner. The real-world till lives on Gumroad;
// products are still loading in, so the shelves link out
// honestly — no fake listings.
const shop = LOCATIONS.find((loc) => loc.path === "/shop");
const kat = CHARACTERS.find((c) => c.id === "kat");

export default function Shop() {
  return (
    <div className="shop-page">
      <LocationScene scene={SCENES.chaosShop}>
        <ChaosShopArt />
      </LocationScene>

      <div className="shop-overlay">
        {shop.image ? (
          <img
            src={shop.image}
            alt="Mikachu's Cosmic Chaos Shop of Wonders"
            className="chaos-logo"
          />
        ) : (
          <ChaosShopLogo />
        )}

        <h1>Mikachu's Cosmic Chaos Shop of Wonders</h1>
        <p className="shop-tagline">
          cosmic chaos, wonders included. the shelves are still loading —
          new wonders drop soon, Glitch.
        </p>

        <a
          className="retro-btn is-gold shop-enter"
          href={shop.shopUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          ▶ enter the shop on Gumroad
        </a>

        {KAT_REAL_PAGE_URL && (
          <a
            className="retro-btn shop-enter"
            href={KAT_REAL_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            🚐 Kat's real-world van →
          </a>
        )}

        <p className="shop-note">
          story loading… Mikachu's still writing this one. the storm cloud
          is real though. mind the lightning.
        </p>
      </div>

      <CharacterSpotlight character={kat} heading="meet the shopkeeper ✦" />

      <div className="shop-book">
        <p className="shop-book-kicker">from the book corner</p>
        <div className="shop-book-cover" aria-hidden="true">
          <span className="shop-book-moon">☾</span>
          <span className="shop-book-title">silly little feelings</span>
          <span className="shop-book-author">Kai Silomar</span>
        </div>
        <p className="shop-book-text">
          <em>silly little feelings</em> by Kai Silomar — silly little
          thoughts, poems, and realizations for the girls who cry quietly
          in their car and still laugh out loud later.
        </p>
        <a
          className="retro-btn"
          href="https://mikachu29.gumroad.com/l/dwcfo"
          target="_blank"
          rel="noopener noreferrer"
        >
          read it on Gumroad
        </a>
      </div>
    </div>
  );
}
