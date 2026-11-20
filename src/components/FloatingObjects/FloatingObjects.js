import useParallax from "../../hooks/useParallax";
import Laptop from "./Laptop";
import Coffee from "./Coffee";
import Flower from "./Flower";
import "./FloatingObjects.css";

// depth: how far the object drifts with the mouse (negative = opposite way, so they balance)
const OBJECTS = [
  { id: "flower-left", Item: Flower, x: "7%", y: "6%", rotate: -8, depth: 24, delay: 0 },
  { id: "coffee", Item: Coffee, x: "77%", y: "9%", rotate: 4, depth: 30, delay: -0.4 },
  { id: "laptop", Item: Laptop, x: "3%", y: "60%", rotate: -5, depth: -28, delay: -0.8 },
  { id: "flower-right", Item: Flower, x: "84%", y: "60%", rotate: 9, depth: -24, delay: -1.2, small: true },
];

export default function FloatingObjects() {
  const ref = useParallax();

  return (
    <div className="objects" ref={ref} aria-hidden="true">
      {OBJECTS.map(({ id, Item, x, y, rotate, depth, delay, small }) => (
        <div
          key={id}
          className="objects__item"
          style={{ left: x, top: y, "--d": depth, "--r": rotate }}
        >
          <div className="objects__sway" style={{ animationDelay: `${delay}s` }}>
            <div className={small ? "objects__small" : undefined}>
              <Item />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
