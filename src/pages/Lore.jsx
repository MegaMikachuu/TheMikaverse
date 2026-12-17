import CharacterSpotlight from "../components/CharacterSpotlight.jsx";
import { CHARACTERS } from "../data/locations.js";

const sho = CHARACTERS.find((c) => c.id === "sho");

export default function Lore() {
    return (
        <div className="Lore">
          <h1>About Lore</h1>
          <h3>Welcome to the LORE</h3>

          <CharacterSpotlight
            character={sho}
            heading="down the alley — the detective's nook ✦"
          />
        </div>

    )

}
