import { PAGES, START } from "../../data/content";

export default function ContentsPage({ active, onSelect, onPrev }) {
  const tab = active ? 0 : -1;
  return (
    <div className="sheet">
      <h2 className="sheet__title">Contents</h2>

      <ul className="toc">
        {PAGES.map((p, i) => (
          <li key={p.id} style={{ "--i": i }}>
            <button className="toc__item" onClick={() => onSelect(p.id)} tabIndex={tab}>
              <span className="toc__title">
                <span className="toc__text">{p.title}</span>
                {/* shown only on hover or keyboard focus (always visible on touch screens) */}
                <small className="toc__hint">{p.hint}</small>
              </span>
              <i className="toc__dots" />
              <b className="toc__page">p. {START[p.id]}</b>
            </button>
          </li>
        ))}
      </ul>

      <div className="sheet__foot">
        <button className="link only-phone" onClick={onPrev} tabIndex={tab}>‹ hello</button>
        <span className="pn">3</span>
      </div>
    </div>
  );
}
