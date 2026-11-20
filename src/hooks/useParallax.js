import { useEffect, useRef } from "react";

/**
 * Writes --mx / --my (-1 to 1) onto one container, at most ~8 times a second
 * and in coarse steps, so the movement feels like stop-motion and stays cheap.
 * Only the elements inside the ref'd container are restyled.
 */
export default function useParallax() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - last < 120 || !ref.current) return;
      last = now;
      const x = Math.round(((e.clientX / window.innerWidth) * 2 - 1) * 8) / 8;
      const y = Math.round(((e.clientY / window.innerHeight) * 2 - 1) * 8) / 8;
      ref.current.style.setProperty("--mx", x);
      ref.current.style.setProperty("--my", y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return ref;
}
