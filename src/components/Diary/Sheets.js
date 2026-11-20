// One small component per kind of sheet. The text comes from data/content.js.
const R = (i) => ({ "--i": i }); // delay for the staggered reveal

function Chips({ items, base = 0 }) {
  return (
    <div className="chips">
      {items.map((x, j) => (
        <span key={x} className="chip rise" style={R(base + j)}>{x}</span>
      ))}
    </div>
  );
}

function Groups({ groups }) {
  return groups.map(([name, items], i) => (
    <div key={name} className="group">
      <h3 className="rise" style={R(i * 2)}>{name}</h3>
      <Chips items={items} base={i * 2 + 1} />
    </div>
  ));
}

function Rows({ rows, base = 0 }) {
  return (
    <ul className="rows">
      {rows.map(([a, b, c], i) => (
        <li key={b} className="rise" style={R(base + i)}>
          <span>{a}</span>
          <div><b>{b}</b><small>{c}</small></div>
        </li>
      ))}
    </ul>
  );
}

const BODY = {
  intro: ({ text, stats }) => (
    <>
      <p className="lead rise" style={R(0)}>{text}</p>
      <div className="stats">
        {stats.map(([n, l], i) => (
          <div key={l} className="stat rise" style={R(i + 1)}><b>{n}</b><span>{l}</span></div>
        ))}
      </div>
    </>
  ),
  education: ({ rows, groups }) => (
    <>
      <Rows rows={rows} />
      <Groups groups={groups} />
    </>
  ),
  timeline: ({ items }) => (
    <ol className="timeline">
      {items.map(([when, title, text], i) => (
        <li key={title + when} className="rise" style={R(i + 1)}>
          <span className="timeline__when">{when}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  ),
  highlights: ({ items }) =>
    items.map(([t, d], i) => (
      <div key={t} className="highlight rise" style={R(i + 1)}>
        <h3>{t}</h3>
        <p>{d}</p>
      </div>
    )),
  groups: ({ groups }) => <Groups groups={groups} />,
  certs: ({ items }) => (
    <ul className="certs">
      {items.map(([t, s], i) => (
        <li key={t} className="rise" style={R(i)}><b>{t}</b><small>{s}</small></li>
      ))}
    </ul>
  ),
  projects: ({ featured, rows }) => (
    <>
      <a className="feature rise" style={R(1)} href={featured.url} target="_blank" rel="noopener noreferrer">
        <h3>{featured.title}</h3>
        <p>{featured.text}</p>
        <u>Visit the site</u>
      </a>
      <Rows rows={rows} base={2} />
    </>
  ),
  board: ({ items }) => (
    <div className="board">
      {items.map(([t, s], i) => (
        <figure key={t} className="pin rise" style={{ ...R(i + 1), "--r": [-2.5, 2, 1.5, -2][i % 4] }}>
          <div className="pin__photo" />
          <figcaption><b>{t}</b><span>{s}</span></figcaption>
        </figure>
      ))}
    </div>
  ),
  contact: ({ items }) => (
    <ul className="contact">
      {items.map(([k, v, href], i) => (
        <li key={k} className="rise" style={R(i + 1)}>
          <span>{k}</span>
          {href ? <a href={href}><b>{v}</b></a> : <b>{v}</b>}
        </li>
      ))}
    </ul>
  ),
};

export default function SheetBody({ sheet }) {
  const Body = BODY[sheet.kind];
  return <Body {...sheet} />;
}
