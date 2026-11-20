import "./Grain.css";

// A fixed film-grain layer over the whole site. It is a small pre-made image tile
// (not a live filter), so it costs almost nothing to draw and does not slow scrolling or animation.
export default function Grain() {
  return <div className="grain" aria-hidden="true" />;
}
