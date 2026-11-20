import { useState } from "react";
import Cover from "./Cover";
import LeftPage from "./LeftPage";
import RightPage from "./RightPage";
import useSections from "../../hooks/useSections";
import useFocusZoom from "../../hooks/useFocusZoom";
import "./Diary.css";
import "./Pages.css";
import "./Sections.css";

export default function Diary() {
  const [open, setOpen] = useState(false);
  // phones show one page at a time: the hello page first, then the contents
  const [showContents, setShowContents] = useState(false);
  const nav = useSections();
  const zoom = useFocusZoom();
  const focus = open && nav.section !== null;

  const close = () => {
    nav.back();
    setOpen(false);
    setShowContents(false);
  };

  const cls = [
    "book",
    open ? "is-open" : "is-closed",
    open && showContents ? "show-contents" : "",
    focus ? "is-focus" : "",
  ].join(" ");

  return (
    <div className={`stage${focus ? " is-focus" : ""}`}>
      {/* dims the desk while a section is open; clicking it goes back to the contents */}
      <div className="scrim" onClick={nav.back} />

      <div className={cls} style={{ "--zoom": zoom }}>
        <div className="page">
          <RightPage active={open} nav={nav} onPrev={() => setShowContents(false)} />
        </div>
        <Cover
          open={open}
          onOpen={() => setOpen(true)}
          back={<LeftPage active={open} onClose={close} onNext={() => setShowContents(true)} />}
        />
      </div>
    </div>
  );
}
