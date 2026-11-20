import { useCallback, useEffect, useState } from "react";
import { PAGES, SECTIONS } from "../data/content";

/**
 * Which section is open, which sheet of it is showing, and which way we last turned.
 * Updates use the functional form, so quick key presses never get lost.
 */
export default function useSections() {
  const [state, setState] = useState({ section: null, sheet: 0, dir: 1 });

  const open = useCallback((id) => setState({ section: id, sheet: 0, dir: 1 }), []);
  const back = useCallback(() => setState({ section: null, sheet: 0, dir: -1 }), []);

  // turn one sheet; at the end of a section, carry on into the next/previous section
  const go = useCallback((d) => {
    setState((p) => {
      if (!p.section) return p;
      const i = p.sheet + d;
      if (i >= 0 && i < SECTIONS[p.section].length) return { ...p, sheet: i, dir: d };
      const j = PAGES.findIndex((x) => x.id === p.section) + d;
      if (j < 0 || j >= PAGES.length) return p;
      const id = PAGES[j].id;
      return { section: id, sheet: d < 0 ? SECTIONS[id].length - 1 : 0, dir: d };
    });
  }, []);

  const isOpen = state.section !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") back();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, back, go]);

  return { ...state, open, back, go };
}
