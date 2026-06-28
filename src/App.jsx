import { useState, useCallback } from "react";
import { fetchUser, fetchAllRepos, aggregateLanguages, fmtNum } from "./github.js";
import ProfileCard from "./components/ProfileCard.jsx";
import LangChart from "./components/LangChart.jsx";
import Heatmap from "./components/Heatmap.jsx";
import RepoCard from "./components/RepoCard.jsx";
import "./styles/app.css";

const SUGGESTIONS = ["torvalds", "gaearon", "sindresorhus", "tj", "yyx990803", "antirez"];
const REPOS_PER_PAGE = 9;

export default function App() {
  const [query, setQuery]     = useState("");
  const [user, setUser]       = useState(null);
  const [repos, setRepos]     = useState([]);
  const [langs, setLangs]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [tab, setTab]         = useState("repos");   // "repos" | "top"
  const [sort, setSort]       = useState("updated"); // "updated" | "stars" | "forks" | "name"
  const [page, setPage]       = useState(1);

  const search = useCallback(async (username) => {
    const u = (username || query).trim().replace(/^@/, "");
    if (!u) return;
    setLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);
    setLangs([]);
    setPage(1);
    try {
      const [userData, repoData] = await Promise.all([
        fetchUser(u),
        fetchAllRepos(u),
      ]);
      setUser(userData);
      setRepos(repoData);
      setLangs(aggregateLanguages(repoData));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [query]);

  const onKey = (e) => { if (e.key === "Enter") search(); };

  // Sorted repos
  const sortedRepos = [...repos].sort((a, b) => {
    if (sort === "stars")   return b.stargazers_count - a.stargazers_count;
    if (sort === "forks")   return b.forks_count - a.forks_count;
    if (sort === "name")    return a.name.localeCompare(b.name);
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  const topRepos = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 8);
  const visibleRepos = sortedRepos.slice(0, page * REPOS_PER_PAGE);
  const hasMore = visibleRepos.length < sortedRepos.length;

  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-mark">⬡</div>
          <span className="logo-text">GitHub<span>Explorer</span></span>
        </div>
        <div className="header-right">
          <span className="api-badge">GitHub REST API v3</span>
        </div>
      </header>

      {/* Hero + Search */}
      <section className="hero">
        <div className="hero-eyebrow">developer analytics</div>
        <h1 className="hero-title">
          Explore any<br />
          <span className="accent">GitHub profile</span>
        </h1>
        <p className="hero-sub">
          Search a GitHub username to see their repos, language breakdown, activity, and contribution stats — live from the GitHub API.
        </p>

        <div className="search-wrap">
          <input
            className="search-input"
            type="text"
            placeholder="Enter GitHub username..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKey}
            autoFocus
          />
          <button className="search-btn" onClick={() => search()} disabled={loading || !query.trim()}>
            {loading ? "Loading..." : "Search →"}
          </button>
        </div>

        <div className="suggestions">
          <span style={{ fontSize: "0.72rem", color: "var(--text3)", fontFamily: "JetBrains Mono, monospace" }}>Try:</span>
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              className="suggestion-chip"
              onClick={() => { setQuery(s); search(s); }}
            >
              @{s}
            </button>
          ))}
        </div>
      </section>

      {/* Main content */}
      <div className="content">
        {/* Error */}
        {error && (
          <div className="error-wrap">
            <span style={{ fontSize: "1.1rem" }}>⚠️</span>
            <span className="error-text">{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="loading-wrap">
            <div className="spinner" />
            <div className="loading-text">Fetching from GitHub API...</div>
          </div>
        )}

        {/* Results */}
        {user && !loading && (
          <>
            <div className="profile-grid">
              {/* Left: Profile card */}
              <ProfileCard user={user} />

              {/* Right: Stats + Charts */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Stat cards */}
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-num green">{fmtNum(totalStars)}</div>
                    <div className="stat-label">Total Stars</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-num blue">{fmtNum(totalForks)}</div>
                    <div className="stat-label">Total Forks</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-num purple">{repos.length}</div>
                    <div className="stat-label">Public Repos</div>
                  </div>
                </div>

                {/* Language chart */}
                <LangChart langs={langs} />

                {/* Top repos by stars */}
                {topRepos.some(r => r.stargazers_count > 0) && (
                  <div className="lang-section">
                    <div className="section-title">Most Starred</div>
                    {topRepos.filter(r => r.stargazers_count > 0).map((repo, i) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="top-repo-row"
                        style={{ textDecoration: "none" }}
                      >
                        <span className="top-repo-rank">#{i + 1}</span>
                        <span className="top-repo-name">{repo.name}</span>
                        <span className="top-repo-stars">⭐ {fmtNum(repo.stargazers_count)}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Heatmap */}
            <Heatmap contributions={user.public_repos * 3} />

            {/* Repos section */}
            <div className="repos-section">
              <div className="repos-header">
                <div className="tabs">
                  <button className={`tab ${tab === "repos" ? "active" : ""}`} onClick={() => setTab("repos")}>
                    All Repos ({repos.length})
                  </button>
                  <button className={`tab ${tab === "top" ? "active" : ""}`} onClick={() => setTab("top")}>
                    ★ Top Starred
                  </button>
                </div>
                <select className="sort-select" value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
                  <option value="updated">Recently Updated</option>
                  <option value="stars">Most Stars</option>
                  <option value="forks">Most Forks</option>
                  <option value="name">Name A–Z</option>
                </select>
              </div>

              {tab === "repos" ? (
                <>
                  {repos.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">📂</div>
                      <div className="empty-text">No public repositories</div>
                    </div>
                  ) : (
                    <>
                      <div className="repos-grid">
                        {visibleRepos.map(repo => (
                          <RepoCard key={repo.id} repo={repo} />
                        ))}
                      </div>
                      {hasMore && (
                        <button className="show-more-btn" onClick={() => setPage(p => p + 1)}>
                          Show more ({sortedRepos.length - visibleRepos.length} remaining)
                        </button>
                      )}
                    </>
                  )}
                </>
              ) : (
                <div className="repos-grid">
                  {[...repos]
                    .sort((a, b) => b.stargazers_count - a.stargazers_count)
                    .filter(r => r.stargazers_count > 0)
                    .slice(0, 12)
                    .map((repo, i) => (
                      <RepoCard key={repo.id} repo={repo} pinned={i < 3} />
                    ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
