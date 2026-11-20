import { PAGES } from "../../data/content";
import ContentsPage from "./ContentsPage";
import SectionPage from "./SectionPage";

// The right-hand page: either the contents, or one sheet of a section.
export default function RightPage({ active, nav, onPrev }) {
  const { section, sheet, dir } = nav;

  return (
    <>
      {section && (
        <nav className="tabs" aria-label="Sections">
          {PAGES.map((p, i) => (
            <button
              key={p.id}
              className={p.id === section ? "is-on" : ""}
              aria-current={p.id === section ? "page" : undefined}
              style={{ "--c": i }}
              onClick={() => nav.open(p.id)}
            >
              {p.title}
            </button>
          ))}
        </nav>
      )}

      {/* changing the key replays the page-turn animation */}
      <div className={`turn${dir < 0 ? " turn--back" : ""}`} key={`${section}:${sheet}`}>
        {section ? (
          <SectionPage id={section} sheet={sheet} onBack={nav.back} onGo={nav.go} />
        ) : (
          <ContentsPage active={active} onSelect={nav.open} onPrev={onPrev} />
        )}
      </div>
    </>
  );
}
