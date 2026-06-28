const BASE = "https://api.github.com";

export async function fetchUser(username) {
  const res = await fetch(`${BASE}/users/${username}`);
  if (!res.ok) {
    if (res.status === 404) throw new Error(`User "${username}" not found`);
    if (res.status === 403) throw new Error("Rate limit exceeded. Wait a minute and try again.");
    throw new Error(`GitHub API error: ${res.status}`);
  }
  return res.json();
}

export async function fetchRepos(username, page = 1) {
  const res = await fetch(
    `${BASE}/users/${username}/repos?per_page=100&sort=updated&page=${page}`
  );
  if (!res.ok) throw new Error(`Failed to fetch repos: ${res.status}`);
  return res.json();
}

export async function fetchAllRepos(username) {
  // Fetch up to 200 repos (2 pages)
  const [p1, p2] = await Promise.all([
    fetchRepos(username, 1),
    fetchRepos(username, 2),
  ]);
  return [...p1, ...p2].filter((r, i, a) => a.findIndex(x => x.id === r.id) === i);
}

// Aggregate language bytes across all repos
export function aggregateLanguages(repos) {
  const langMap = {};
  for (const repo of repos) {
    if (repo.language) {
      langMap[repo.language] = (langMap[repo.language] || 0) + (repo.size || 1);
    }
  }
  const total = Object.values(langMap).reduce((a, b) => a + b, 0);
  return Object.entries(langMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([name, bytes]) => ({
      name,
      bytes,
      pct: total > 0 ? ((bytes / total) * 100).toFixed(1) : "0.0",
    }));
}

// Simple simulated activity heatmap (52 weeks × 7 days)
export function generateHeatmap(contributions) {
  const weeks = 52;
  const days = 7;
  const data = [];
  // Use a seeded-ish random from contribution count
  let seed = contributions || 500;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return (seed >>> 0) / 0xffffffff;
  };
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let d = 0; d < days; d++) {
      const r = rand();
      const level = r < 0.4 ? 0 : r < 0.6 ? 1 : r < 0.78 ? 2 : r < 0.92 ? 3 : 4;
      col.push(level);
    }
    data.push(col);
  }
  return data;
}

export function timeAgo(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)}mo ago`;
  return `${Math.floor(diff / 31536000)}y ago`;
}

export function fmtNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return String(n);
}
