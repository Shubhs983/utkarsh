import LogoMark from '../components/Logo.jsx';

// Teacher dashboard - TEMPLATE 1: dark sidebar + top bar + content area.
// Content is intentionally empty. Add your sections inside the "t-content" area later.
function TeacherDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();

  return (
    <div className="t-layout">
      <aside className="t-sidebar">
        <div className="t-logo">
          <LogoMark />
          <span className="logo-text">Utkarsh</span>
        </div>

        <p className="t-menu-label">Menu</p>
        <nav>
          <a className="t-link active">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            Dashboard
          </a>
          {/* Add more sidebar links here later */}
        </nav>
      </aside>

      <div className="t-main">
        <header className="t-topbar">
          <div>
            <h3>Teacher Dashboard</h3>
            <p className="crumbs">Home / Dashboard</p>
          </div>
          <div className="user-chip">
            <span className="avatar pink">{initial}</span>
            <div className="user-info">
              <strong>{user.username}</strong>
              <small>Teacher</small>
            </div>
            <button className="ghost-btn" onClick={onLogout}>Logout</button>
          </div>
        </header>

        <main className="t-content">
          <div className="empty-card">
            <div className="empty-icon pink">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M3 9h18M9 21V9" />
              </svg>
            </div>
            <h4>Nothing here yet</h4>
            <p>Teacher content will be added here.</p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default TeacherDashboard;