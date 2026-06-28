import { getLangColor } from "../langColors.js";
import { fmtNum, timeAgo } from "../github.js";

export default function RepoCard({ repo, pinned }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className={`repo-card${pinned ? " pinned" : ""}`}
    >
      <div className="repo-top">
        <div className="repo-name">
          <span style={{ opacity: 0.6, marginRight: 2 }}>📁</span> {repo.name}
        </div>
        {pinned && <span className="pin-badge">★ Top</span>}
      </div>

      {repo.description && (
        <div className="repo-desc">{repo.description}</div>
      )}

      {repo.topics && repo.topics.length > 0 && (
        <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
          {repo.topics.slice(0, 4).map(t => (
            <span key={t} style={{
              fontSize: "0.67rem",
              background: "rgba(88,166,255,0.1)",
              color: "var(--blue)",
              border: "1px solid rgba(88,166,255,0.2)",
              borderRadius: "20px",
              padding: "1px 7px",
              fontFamily: "JetBrains Mono, monospace"
            }}>{t}</span>
          ))}
        </div>
      )}

      <div className="repo-footer">
        {repo.language && (
          <>
            <div className="repo-lang-dot" style={{ background: getLangColor(repo.language) }} />
            <span className="repo-lang-name">{repo.language}</span>
          </>
        )}
        {repo.stargazers_count > 0 && (
          <div className="repo-stat">
            <span>⭐</span>
            <span>{fmtNum(repo.stargazers_count)}</span>
          </div>
        )}
        {repo.forks_count > 0 && (
          <div className="repo-stat">
            <span>🍴</span>
            <span>{fmtNum(repo.forks_count)}</span>
          </div>
        )}
        <span className="repo-updated">{timeAgo(repo.updated_at)}</span>
      </div>
    </a>
  );
}
