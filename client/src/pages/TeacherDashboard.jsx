import { useState } from 'react';
import LogoMark from '../components/Logo.jsx';
import TeacherSupplies from '../components/teacher/TeacherSupplies.jsx';

// Teacher dashboard - TEMPLATE 1: dark sidebar + top bar + content area.
// The sidebar menu chooses what the content area shows.
function TeacherDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();
  const [view, setView] = useState('dashboard'); // 'dashboard' | 'supplies'

  const title = view === 'supplies' ? 'School supplies' : 'Teacher Dashboard';
  const crumbs = view === 'supplies' ? 'Home / School supplies' : 'Home / Dashboard';

  return (
    <div className="t-layout">
      <aside className="t-sidebar">
        <div className="t-logo">
          <LogoMark />
          <span className="logo-text">Utkarsh</span>
        </div>

        <p className="t-menu-label">Menu</p>
        <nav>
          <button
            className={view === 'dashboard' ? 't-link active' : 't-link'}
            onClick={() => setView('dashboard')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            Dashboard
          </button>

          <button
            className={view === 'supplies' ? 't-link active' : 't-link'}
            onClick={() => setView('supplies')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <path d="M3.3 7L12 12l8.7-5" />
              <path d="M12 22V12" />
            </svg>
            School supplies
          </button>
          {/* Add more sidebar links here later */}
        </nav>
      </aside>

      <div className="t-main">
        <header className="t-topbar">
          <div>
            <h3>{title}</h3>
            <p className="crumbs">{crumbs}</p>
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
          {view === 'supplies' ? (
            <TeacherSupplies />
          ) : (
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
          )}
        </main>
      </div>
    </div>
  );
}

export default TeacherDashboard;
