import { useState, useEffect } from 'react';
import LogoMark from './Logo.jsx';
import DistrictMap from './DistrictMap.jsx';

// Administration dashboard - TEMPLATE 2: top navbar + gradient header band + content area.
// It shows the map of the district that belongs to the logged-in admin.
function AdminDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();

  const [mapInfo, setMapInfo] = useState(null); // { district, state, center, zoom, boundary }
  const [error, setError] = useState('');

  // Which markers are on the map? 'none' | 'all' (grey) | 'supply' (coloured)
  const [mode, setMode] = useState('none');
  const [schools, setSchools] = useState(null);   // data for the grey markers
  const [supply, setSupply] = useState(null);     // data for the coloured markers: { totalItems, schools }
  const [loadingMode, setLoadingMode] = useState(null); // which button is loading right now
  const [schoolsError, setSchoolsError] = useState('');

  // Ask the backend which district this admin manages (runs once when the dashboard opens)
  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/admin/map', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setMapInfo(data))
      .catch(() => setError('Could not load the district map.'));
  }, []);

  // Called when one of the two map buttons is clicked
  async function handleMode(newMode) {
    // clicking the button that is already on -> hide all markers
    if (mode === newMode) {
      setMode('none');
      return;
    }
    // grey markers were downloaded before -> just show them again
    // (supply data is downloaded again every time, so it is always up to date)
    if (newMode === 'all' && schools) {
      setMode('all');
      return;
    }

    setLoadingMode(newMode);
    setSchoolsError('');
    try {
      const token = localStorage.getItem('token');
      const url = newMode === 'all' ? '/api/admin/schools' : '/api/admin/school-supply';
      const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('failed');
      const data = await res.json();

      if (newMode === 'all') setSchools(data);
      else setSupply(data);
      setMode(newMode);
    } catch (err) {
      setSchoolsError('Could not load schools. Please try again.');
    }
    setLoadingMode(null);
  }

  // The markers to draw, depending on the button that is on
  const markers = mode === 'all' ? schools || [] : mode === 'supply' && supply ? supply.schools : [];
  const totalItems = supply ? supply.totalItems : 0;

  // Small summary line under the map title
  let summary = '';
  if (mode === 'all' && schools) {
    summary = ` · ${schools.length} government ${schools.length === 1 ? 'school' : 'schools'}`;
  } else if (mode === 'supply' && supply) {
    const countOf = (status) => supply.schools.filter((s) => s.status === status).length;
    const parts = [
      `${countOf('critical')} critical`,
      `${countOf('low')} low`,
      `${countOf('good')} well supplied`
    ];
    if (countOf('nodata') > 0) parts.push(`${countOf('nodata')} no data`);
    summary = ` · ${supply.schools.length} schools: ${parts.join(', ')}`;
  }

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
              {mapInfo && <p>{mapInfo.district}{summary}</p>}
            </div>

            {mapInfo && (
              <div className="map-actions">
                {/* Button 1: grey markers for all government schools */}
                <button
                  className={mode === 'all' ? 'map-btn active' : 'map-btn'}
                  onClick={() => handleMode('all')}
                  disabled={loadingMode !== null}
                  aria-pressed={mode === 'all'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  {loadingMode === 'all' ? 'Loading...' : 'Government schools'}
                </button>

                {/* Button 2: coloured markers based on supplies */}
                <button
                  className={mode === 'supply' ? 'map-btn active' : 'map-btn'}
                  onClick={() => handleMode('supply')}
                  disabled={loadingMode !== null}
                  aria-pressed={mode === 'supply'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 20V11M12 20V4M19 20v-6" />
                  </svg>
                  {loadingMode === 'supply' ? 'Loading...' : 'Supply status'}
                </button>
              </div>
            )}
          </div>

          {schoolsError && <p className="map-note error-text">{schoolsError}</p>}
          {mode !== 'none' && markers.length === 0 && (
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
              mode={mode}
              markers={markers}
              totalItems={totalItems}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;