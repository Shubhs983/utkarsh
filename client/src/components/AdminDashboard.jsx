import LogoMark from './Logo.jsx';

// Administration dashboard - TEMPLATE 2: top navbar + gradient header band + overlapping content card.
// Content is intentionally empty. Add your sections inside the "a-content" area later.
function AdminDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();

  return (
    <div className="a-layout">
      <header className="a-navbar">
        <div className="a-brand">
          <LogoMark />
          <span className="logo-text">Utkarsh</span>
          <span className="pill">Administration</span>
        </div>
        <div className="user-chip">
          <span className="avatar orchid">{initial}</span>
          <div className="user-info">
            <strong>{user.username}</strong>
            <small>Administrator</small>
          </div>
          <button className="ghost-btn" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <section className="a-hero">
        <div className="a-hero-inner">
          <h1>Administration Dashboard</h1>
          <p>Overview and management</p>
        </div>
      </section>

      <main className="a-content">
        <div className="empty-card">
          <div className="empty-icon orchid">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M3 9h18M9 21V9" />
            </svg>
          </div>
          <h4>Nothing here yet</h4>
          <p>Administration content will be added here.</p>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;