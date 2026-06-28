import { fmtNum } from "../github.js";

export default function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <div className="avatar-wrap">
        <img className="avatar" src={user.avatar_url} alt={user.login} />
        <div className="avatar-ring" />
      </div>

      <div>
        <div className="profile-name">{user.name || user.login}</div>
        <div className="profile-login">@{user.login}</div>
      </div>

      {user.bio && <div className="profile-bio">{user.bio}</div>}

      <div className="profile-meta">
        {user.company && (
          <div className="meta-item">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M1.5 14.25c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25v12.5ZM5 4.75A.75.75 0 0 1 5.75 4h1.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75h-1.5A.75.75 0 0 1 5 6.25Zm3 0A.75.75 0 0 1 8.75 4h1.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75h-1.5A.75.75 0 0 1 8 6.25Z"/>
            </svg>
            <span>{user.company}</span>
          </div>
        )}
        {user.location && (
          <div className="meta-item">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"/>
            </svg>
            <span>{user.location}</span>
          </div>
        )}
        {user.blog && (
          <div className="meta-item">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M7.775 3.275a.75.75 0 0 0 1.06 1.06l1.25-1.25a2 2 0 1 1 2.83 2.83l-2.5 2.5a2 2 0 0 1-2.83 0 .75.75 0 0 0-1.06 1.06 3.5 3.5 0 0 0 4.95 0l2.5-2.5a3.5 3.5 0 0 0-4.95-4.95l-1.25 1.25Zm-4.69 9.64a2 2 0 0 1 0-2.83l2.5-2.5a2 2 0 0 1 2.83 0 .75.75 0 0 0 1.06-1.06 3.5 3.5 0 0 0-4.95 0l-2.5 2.5a3.5 3.5 0 0 0 4.95 4.95l1.25-1.25a.75.75 0 0 0-1.06-1.06l-1.25 1.25a2 2 0 0 1-2.83 0Z"/>
            </svg>
            <a href={user.blog.startsWith("http") ? user.blog : `https://${user.blog}`}
               target="_blank" rel="noopener noreferrer"
               style={{ color: "var(--blue)", textDecoration: "none", fontSize: "0.8rem" }}>
              {user.blog.replace(/^https?:\/\//, "").slice(0, 28)}
            </a>
          </div>
        )}
        {user.twitter_username && (
          <div className="meta-item">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.3 6.3 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15"/>
            </svg>
            <span>@{user.twitter_username}</span>
          </div>
        )}
        <div className="meta-item">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm4.879-2.773 4.264 2.559a.25.25 0 0 1 0 .428l-4.264 2.559A.25.25 0 0 1 6 10.559V5.442a.25.25 0 0 1 .379-.215Z"/>
          </svg>
          <span>Joined {new Date(user.created_at).getFullYear()}</span>
        </div>
      </div>

      <div className="follow-row">
        <div className="follow-stat">
          <span className="follow-num">{fmtNum(user.followers)}</span>
          <span className="follow-label">Followers</span>
        </div>
        <div className="follow-stat">
          <span className="follow-num">{fmtNum(user.following)}</span>
          <span className="follow-label">Following</span>
        </div>
        <div className="follow-stat">
          <span className="follow-num">{fmtNum(user.public_repos)}</span>
          <span className="follow-label">Repos</span>
        </div>
      </div>

      <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="gh-link">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
        </svg>
        View on GitHub
      </a>
    </div>
  );
}
