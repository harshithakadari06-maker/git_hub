import { generateHeatmap } from "../github.js";

export default function Heatmap({ contributions }) {
  const data = generateHeatmap(contributions);

  return (
    <div className="heatmap-wrap">
      <div className="section-title">Contribution Activity (last 52 weeks)</div>
      <div className="heatmap-grid">
        {data.map((week, wi) => (
          <div key={wi} className="heatmap-col">
            {week.map((level, di) => (
              <div
                key={di}
                className={`heatmap-cell${level > 0 ? ` l${level}` : ""}`}
                title={`Week ${wi + 1}, ${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][di]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="heatmap-legend">
        <span className="heatmap-legend-label">Less</span>
        <div className="heatmap-legend-cells">
          {[0,1,2,3,4].map(l => (
            <div key={l} className={`heatmap-cell${l > 0 ? ` l${l}` : ""}`} />
          ))}
        </div>
        <span className="heatmap-legend-label">More</span>
      </div>
    </div>
  );
}
