import { getLangColor } from "../langColors.js";

export default function LangChart({ langs }) {
  if (!langs || langs.length === 0) return null;

  return (
    <div className="lang-section">
      <div className="section-title">Languages</div>

      {/* Segmented bar */}
      <div className="lang-bar-track">
        {langs.map(l => (
          <div
            key={l.name}
            className="lang-bar-seg"
            style={{ width: `${l.pct}%`, background: getLangColor(l.name) }}
            title={`${l.name} — ${l.pct}%`}
          />
        ))}
      </div>

      {/* Pills */}
      <div className="lang-list">
        {langs.map(l => (
          <div key={l.name} className="lang-pill">
            <div className="lang-dot" style={{ background: getLangColor(l.name) }} />
            <span>{l.name}</span>
            <span className="lang-pct">{l.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
