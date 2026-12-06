import { useState, useEffect } from 'react';
import LogoMark from './Logo.jsx';
import DistrictMap from './DistrictMap.jsx';

// Administration dashboard - TEMPLATE 2: top navbar + gradient header band + content area.
// It shows the map of the district that belongs to the logged-in admin.
function AdminDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();

  const [mapInfo, setMapInfo] = useState(null); // { district, state, center, zoom, boundary }
  const [error, setError] = useState('');

  const [schools, setSchools] = useState(null);        // null = not loaded yet
  const [showSchools, setShowSchools] = useState(false); // are the markers visible?
  const [loadingSchools, setLoadingSchools] = useState(false);
  const [schoolsError, setSchoolsError] = useState('');

  // Ask the backend which district this admin manages (runs once when the dashboard opens)
  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/admin/map', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setMapInfo(data))
      .catch(() => setError('Could not load the district map.'));
  }, []);

  // Button: show / hide the school markers
  async function handleToggleSchools() {
    if (showSchools) {          // already visible -> hide
      setShowSchools(false);
      return;
    }
    if (schools) {              // already downloaded earlier -> just show again
      setShowSchools(true);
      return;
    }

    // first click: download this admin's schools from the backend
    setLoadingSchools(true);
    setSchoolsError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/admin/schools', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('failed');
      const data = await res.json();
      setSchools(data);
      setShowSchools(true);
    } catch (err) {
      setSchoolsError('Could not load schools. Please try again.');
    }
    setLoadingSchools(false);
  }

  const count = schools ? schools.length : 0;
  const buttonText = loadingSchools
    ? 'Loading schools...'
    : showSchools
    ? 'Hide schools'
    : 'Show schools';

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
          <p>{mapInfo ? `${mapInfo.district}, ${mapInfo.state}` : 'Overview and management'}</p>
        </div>
      </section>

      <main className="a-content">
        <div className="map-card">
          <div className="map-card-head">
            <div className="map-title">
              <h4>District map</h4>
              {mapInfo && (
                <p>
                  {mapInfo.district}
                  {showSchools && schools
                    ? ` · ${count} government ${count === 1 ? 'school' : 'schools'}`
                    : ''}
                </p>
              )}
            </div>

            {mapInfo && (
              <button
                className={showSchools ? 'map-btn active' : 'map-btn'}
                onClick={handleToggleSchools}
                disabled={loadingSchools}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                {buttonText}
              </button>
            )}
          </div>

          {schoolsError && <p className="map-note error-text">{schoolsError}</p>}
          {showSchools && schools && schools.length === 0 && (
            <p className="map-note">No schools found for this admin yet.</p>
          )}

          {error && <p className="map-status error-text">{error}</p>}
          {!error && !mapInfo && <p className="map-status">Loading map...</p>}
          {mapInfo && (
            <DistrictMap
              key={mapInfo.district}
              center={mapInfo.center}
              zoom={mapInfo.zoom}
              boundary={mapInfo.boundary}
              schools={schools || []}
              showSchools={showSchools}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;