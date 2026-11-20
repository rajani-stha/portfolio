import { PAGES, SECTIONS, START } from "../../data/content";
import SheetBody from "./Sheets";

export default function SectionPage({ id, sheet, onBack, onGo }) {
  const page = PAGES.find((p) => p.id === id);
  const sheets = SECTIONS[id];
  const data = sheets[sheet];
  const n = sheets.length;

  return (
    <div className="sheet">
      <h2 className="sheet__title">{page.title}</h2>
      <div className="kicker">{data.title}</div>
      <SheetBody sheet={data} />

      <div className="sheet__foot">
        <button className="link" onClick={onBack}>back to contents</button>
        {n > 1 && (
          <div className="flip">
            <button onClick={() => onGo(-1)} disabled={sheet === 0} aria-label="Previous page">‹</button>
            <span>{sheet + 1} / {n}</span>
            <button onClick={() => onGo(1)} disabled={sheet === n - 1} aria-label="Next page">›</button>
          </div>
        )}
        <span className="pn">{START[id] + sheet}</span>
      </div>
    </div>
  );
}
