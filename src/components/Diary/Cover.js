import { useMemo } from "react";
import { ME } from "../../data/content";

export default function Cover({ open, onOpen, back }) {
  // the date stamp works like the header of a diary entry
  const today = useMemo(
    () => new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" }),
    []
  );

  return (
    <div className="cover">
      {/* front of the cover (what you see when the diary is closed) */}
      <div className="cover__front" aria-hidden={open}>
        <div className="cover__band" />
        <div className="label">
          <p className="label__stamp">{today}</p>
          <p className="label__hi">Hey there!</p>
          <p className="label__welcome">Welcome to my little corner of the internet.</p>
          <h1 className="label__name">{ME.name}</h1>
          <p className="label__intro">{ME.intro}</p>
          <button className="btn" onClick={onOpen} aria-expanded={open} tabIndex={open ? -1 : 0}>
            Open my diary
          </button>
        </div>
      </div>

      {/* back of the cover = the left page once the diary is open */}
      <div className="cover__back" aria-hidden={!open}>{back}</div>
    </div>
  );
}
