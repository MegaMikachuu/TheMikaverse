import { Link } from "react-router-dom";
import CharacterSpotlight from "../components/CharacterSpotlight.jsx";
import { CHARACTERS, CANON_RECORDS } from "../data/locations.js";
import "./Lore.css";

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

          <section className="canon-records" aria-label="Canon records">
            <h2 className="canon-records-heading">canon records ✦</h2>
            <p className="canon-records-note">
              straight from the Master Universe Archive — separate characters
              stay separate, undecided stays undecided. Mika is the final
              authority.
            </p>
            <div className="canon-records-grid">
              {CANON_RECORDS.map((record) => (
                <article key={record.id} className="canon-record">
                  <h3>{record.name}</h3>
                  <p className="canon-record-status">{record.status}</p>
                  <p>{record.note}</p>
                  {record.link && (
                    <Link to={record.link} className="canon-record-link">
                      {record.linkLabel} →
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>

    )

}
