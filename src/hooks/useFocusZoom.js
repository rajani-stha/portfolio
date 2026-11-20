import { useEffect, useState } from "react";

// How much to enlarge the book when a section is open. This mirrors the page-size
// maths in Diary.css (the --W variable) so the page always fits the screen.
function calc() {
  const iw = window.innerWidth;
  const ih = window.innerHeight;
  const phone = iw <= 700;
  const W = phone
    ? Math.min(iw * 0.88, 420, (ih - 144) / 1.28)
    : Math.min(iw * 0.47, 440, (ih - (ih <= 520 ? 48 : 80)) / 1.28);
  const room = phone ? 0.78 : 0.9; // phones keep space below for the tabs
  return Math.max(1, Math.min(1.7, (ih * room) / (W * 1.28), (iw * 0.94) / W));
}

export default function useFocusZoom() {
  const [zoom, setZoom] = useState(calc);
  useEffect(() => {
    const onResize = () => setZoom(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return zoom;
}
