import { useEffect, useState } from "react";
import {
  getRadioState,
  onRadioChange,
  setRadioOnAir,
  RADIO_TRACKS,
} from "./sound.js";

// useRadio — subscribe to the Velvet Rift ON AIR controller
// (Phase 8). The signal lives in the sound module so it keeps
// playing across routes; this hook just mirrors it into React.
export function useRadio() {
  const [state, setState] = useState(getRadioState);

  useEffect(() => onRadioChange(setState), []);

  return {
    onAir: state.onAir,
    track: state.track,
    trackName: RADIO_TRACKS[state.track % RADIO_TRACKS.length],
    setOnAir: setRadioOnAir,
    toggleOnAir: () => setRadioOnAir(!state.onAir),
  };
}
