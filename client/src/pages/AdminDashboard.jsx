import { useState, useEffect } from 'react';
import LogoMark from '../components/Logo.jsx';
import DistrictMap from '../components/admin/DistrictMap.jsx';
import SchoolPanel from '../components/admin/SchoolPanel.jsx';
import { authHeaders } from '../utils/api.js';

// Administration dashboard - TEMPLATE 2: top navbar + gradient header band + content area.
// Content: a school panel (left) and the map of this admin's district (right).
function AdminDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();

  const [mapInfo, setMapInfo] = useState(null); // { district, state, center, zoom, boundary }
  const [error, setError] = useState('');

  const [schools, setSchools] = useState([]);   // all schools of this admin (list + grey markers)
  const [schoolsLoading, setSchoolsLoading] = useState(true);
  const [schoolsError, setSchoolsError] = useState('');

  // Which markers are on the map? 'none' | 'all' (grey) | 'supply' (coloured)
  const [mode, setMode] = useState('none');
  const [supply, setSupply] = useState(null);   // data for the coloured markers: { totalItems, schools }
  const [supplyLoading, setSupplyLoading] = useState(false);
  const [supplyError, setSupplyError] = useState('');

  const [selectedId, setSelectedId] = useState(null); // the school whose table is open (null = show the list)
  const [focus, setFocus] = useState(null);           // asks the map to move to a school chosen from the list

  // When the dashboard opens: load the district map info and the list of schools
  useEffect(() => {
    fetch('/api/admin/map', { headers: authHeaders() })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setMapInfo(data))
      .catch(() => setError('Could not load the district map.'));

    fetch('/api/admin/schools', { headers: authHeaders() })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setSchools(data))
      .catch(() => setSchoolsError('Could not load schools.'))
      .finally(() => setSchoolsLoading(false));
  }, []);

  // Called when one of the two map buttons is clicked
  async function handleMode(newMode) {
    // clicking the button that is already on -> hide all markers
    if (mode === newMode) {
      setMode('none');
      return;
    }
    // grey markers use the school list we already have
    if (newMode === 'all') {
      setMode('all');
      return;
    }

    // coloured markers: download the supply status (fresh every time)
    setSupplyLoading(true);
    setSupplyError('');
    try {
      const res = await fetch('/api/admin/school-supply', { headers: authHeaders() });
      if (!res.ok) throw new Error('failed');
      setSupply(await res.json());
      setMode('supply');
    } catch (err) {
      setSupplyError('Could not load supply status. Please try again.');
    }
    setSupplyLoading(false);
  }

  // A marker was clicked on the map
  function handleMarkerSelect(id) {
    setSelectedId(id);
  }
  // A school was clicked in the list -> open it AND move the map to it
  function handleListSelect(id) {
    setSelectedId(id);
    setFocus({ id, at: Date.now() });
  }
  // Back to the list
  function handleClear() {
    setSelectedId(null);
  }

  // The markers to draw, depending on the button that is on
  const markers = mode === 'all' ? schools : mode === 'supply' && supply ? supply.schools : [];

  // Small summary line under the map title
  let summary = '';
  if (mode === 'all') {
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
                  disabled={supplyLoading}
                  aria-pressed={mode === 'all'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  Government schools
                </button>

                {/* Button 2: coloured markers based on supplies */}
                <button
                  className={mode === 'supply' ? 'map-btn active' : 'map-btn'}
                  onClick={() => handleMode('supply')}
                  disabled={supplyLoading}
                  aria-pressed={mode === 'supply'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 20V11M12 20V4M19 20v-6" />
                  </svg>
                  {supplyLoading ? 'Loading...' : 'Supply status'}
                </button>
              </div>
            )}
          </div>

          {supplyError && <p className="map-note error-text">{supplyError}</p>}

          {error && <p className="map-status error-text">{error}</p>}
          {!error && !mapInfo && <p className="map-status">Loading map...</p>}

          {mapInfo && (
            <div className="map-layout">
              <SchoolPanel
                schools={schools}
                loading={schoolsLoading}
                error={schoolsError}
                selectedId={selectedId}
                onSelect={handleListSelect}
                onBack={handleClear}
              />
              <DistrictMap
                key={mapInfo.district}
                center={mapInfo.center}
                zoom={mapInfo.zoom}
                boundary={mapInfo.boundary}
                mode={mode}
                markers={markers}
                allSchools={schools}
                selectedId={selectedId}
                focus={focus}
                onSelect={handleMarkerSelect}
                onClear={handleClear}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;