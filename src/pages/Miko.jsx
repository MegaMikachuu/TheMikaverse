import CharacterSpotlight from "../components/CharacterSpotlight.jsx";
import { CHARACTERS } from "../data/locations.js";

const miko = CHARACTERS.find((c) => c.id === "miko");

export default function Miko() {


    return (
        <div className="Miko">
          <h1>About Miko</h1>
          <h3>Welcome to the Miko</h3>

          <CharacterSpotlight
            character={miko}
            heading="the klepto fox wisp ✦"
          />
        </div>

    )

}
