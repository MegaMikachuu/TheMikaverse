import { useEffect, useState } from "react";
import { useSave } from "../save/SaveContext.jsx";
import PixelIcon from "./PixelIcon.jsx";

// The little floppy that blinks whenever progress writes to
// the save file — retro save feel, honest feedback.
export default function SaveIndicator() {
  const { savePulse } = useSave();
  const [state, setState] = useState("hidden"); // hidden | saving | saved

  useEffect(() => {
    if (savePulse === 0) return;
    setState("saving");
    const toSaved = setTimeout(() => setState("saved"), 550);
    const toHidden = setTimeout(() => setState("hidden"), 1750);
    return () => {
      clearTimeout(toSaved);
      clearTimeout(toHidden);
    };
  }, [savePulse]);

  if (state === "hidden") return null;

  return (
    <div className={`save-indicator is-${state}`} role="status" aria-live="polite">
      <PixelIcon glyph="floppy" size={18} />
      <span>{state === "saving" ? "saving…" : "saved ✦"}</span>
    </div>
  );
}
