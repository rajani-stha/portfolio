import portrait from "../../assets/portrait.jpg";
import { ME, HELLO, NOW } from "../../data/content";

export default function LeftPage({ active, onClose, onNext }) {
  const tab = active ? 0 : -1; // keep hidden buttons out of keyboard focus
  return (
    <div className="sheet">
      <div className="polaroid">
        <img src={portrait} alt={ME.name} />
        <span>Rajani</span>
      </div>

      <h2 className="sheet__title">Hello,</h2>
      <p className="sheet__text">{HELLO}</p>

      <div className="now">
        <small>Right now I’m</small>
        <div className="now__words">
          {NOW.map((w, i) => (
            <span key={w} style={{ "--k": i }}>{w}</span>
          ))}
        </div>
      </div>

      <div className="sheet__foot">
        <button className="link" onClick={onClose} tabIndex={tab}>close diary</button>
        <button className="link only-phone" onClick={onNext} tabIndex={tab}>contents ›</button>
        <span className="pn">2</span>
      </div>
    </div>
  );
}
