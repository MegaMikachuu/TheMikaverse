import { Link } from "react-router-dom";
import PixelIcon from "./PixelIcon.jsx";

// A character spotlight card: canon facts + Mikachu's exact
// lines, familiars, and a story-loading slot for deeper lore.
export default function CharacterSpotlight({ character, heading }) {
  return (
    <section className="character-spotlight" aria-label={`Meet ${character.name}`}>
      <p className="character-spotlight-kicker">{heading}</p>
      <h2 className="character-name">
        <PixelIcon glyph={character.glyph} size={24} />
        {character.name}
      </h2>
      <p className="character-aka">{character.aka}</p>
      <blockquote className="character-quote">“{character.quote}”</blockquote>
      {character.lines.map((line) => (
        <p key={line} className="character-line">
          {line}
        </p>
      ))}
      <div className="character-familiars">
        {character.familiars.map((fam) => (
          <p key={fam.name} className="character-familiar">
            <strong>{fam.name}</strong> — {fam.blurb}
          </p>
        ))}
      </div>
      <p className="character-story-note">{character.storyNote}</p>
      <Link to="/world3d" state={{ boot: true }} className="character-world-link">
        ✦ find {character.name.split(" ").pop()} out in the world
      </Link>
    </section>
  );
}
