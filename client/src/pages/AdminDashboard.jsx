
import { useState, useEffect } from 'react';
import LogoMark from '../components/Logo.jsx';
import DistrictMap from '../components/admin/DistrictMap.jsx';
import SchoolPanel from '../components/admin/SchoolPanel.jsx';
// import NGOVerification from '../components/admin/NGOVerification/NGOVerification.jsx';
import { authHeaders } from '../utils/api.js';

function AdminDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();

  const [activeSection, setActiveSection] = useState('schools');

  const [mapInfo, setMapInfo] = useState(null);
  const [error, setError] = useState('');

  const [schools, setSchools] = useState([]);
  const [schoolsLoading, setSchoolsLoading] = useState(true);
  const [schoolsError, setSchoolsError] = useState('');

  // Map marker mode: none | all | supply
  const [mode, setMode] = useState('none');
  const [supply, setSupply] = useState(null);
  const [supplyLoading, setSupplyLoading] = useState(false);
  const [supplyError, setSupplyError] = useState('');

  const [selectedId, setSelectedId] = useState(null);
  const [focus, setFocus] = useState(null);

  // Load district map and schools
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

  // Handle map buttons
  async function handleMode(newMode) {
    if (mode === newMode) {
      setMode('none');
      return;
    }

    if (newMode === 'all') {
      setMode('all');
      return;
    }

    setSupplyLoading(true);
    setSupplyError('');

    try {
      const res = await fetch('/api/admin/school-supply', {
        headers: authHeaders()
      });

      if (!res.ok) throw new Error('Failed');

      setSupply(await res.json());
      setMode('supply');
    } catch (err) {
      setSupplyError(
        'Could not load supply status. Please try again.'
      );
    } finally {
      setSupplyLoading(false);
    }
  }

  function handleMarkerSelect(id) {
    setSelectedId(id);
  }

  function handleListSelect(id) {
    setSelectedId(id);
    setFocus({ id, at: Date.now() });
  }

  function handleClear() {
    setSelectedId(null);
  }

  // School map markers
  const markers =
    mode === 'all'
      ? schools
      : mode === 'supply' && supply
        ? supply.schools
        : [];

  // Map summary
  let summary = '';

  if (mode === 'all') {
    summary = ` · ${schools.length} government ${
      schools.length === 1 ? 'school' : 'schools'
    }`;
  } else if (mode === 'supply' && supply) {
    const countOf = (status) =>
      supply.schools.filter((s) => s.status === status).length;

    const parts = [
      `${countOf('critical')} critical`,
      `${countOf('low')} low`,
      `${countOf('good')} well supplied`
    ];

    if (countOf('nodata') > 0) {
      parts.push(`${countOf('nodata')} no data`);
    }

    summary = ` · ${supply.schools.length} schools: ${parts.join(', ')}`;
  }

  return (
    <div className="a-layout">

      {/* TOP NAVBAR */}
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

          <button className="ghost-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="a-hero">
        <div className="a-hero-inner">
          <h1>Administration Dashboard</h1>

          <p>
            {mapInfo
              ? `${mapInfo.district}, ${mapInfo.state}`
              : 'Overview and management'}
          </p>
        </div>
      </section>

      {/* NEW ADMIN NAVIGATION */}
      <div className="admin-tabs">
        <button
          className={
            activeSection === 'schools' ? 'admin-tab active' : 'admin-tab'
          }
          onClick={() => setActiveSection('schools')}
        >
          <span>🏫</span>
          School Management
        </button>

        <button
          className={
            activeSection === 'ngos' ? 'admin-tab active' : 'admin-tab'
          }
          onClick={() => setActiveSection('ngos')}
        >
          <span>🛡️</span>
          NGO Verification
        </button>
      </div>

      {/* MAIN CONTENT */}
      <main className="a-content">

        {/* EXISTING SCHOOL MANAGEMENT */}
        {activeSection === 'schools' && (
          <div className="map-card">

            <div className="map-card-head">
              <div className="map-title">
                <h4>District map</h4>

                {mapInfo && (
                  <p>
                    {mapInfo.district}
                    {summary}
                  </p>
                )}
              </div>

              {mapInfo && (
                <div className="map-actions">

                  <button
                    className={
                      mode === 'all'
                        ? 'map-btn active'
                        : 'map-btn'
                    }
                    onClick={() => handleMode('all')}
                    disabled={supplyLoading}
                    aria-pressed={mode === 'all'}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                      <circle cx="12" cy="9.5" r="2.5" />
                    </svg>
                    Government schools
                  </button>

                  <button
                    className={
                      mode === 'supply'
                        ? 'map-btn active'
                        : 'map-btn'
                    }
                    onClick={() => handleMode('supply')}
                    disabled={supplyLoading}
                    aria-pressed={mode === 'supply'}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 20V11M12 20V4M19 20v-6" />
                    </svg>

                    {supplyLoading
                      ? 'Loading...'
                      : 'Supply status'}
                  </button>

                </div>
              )}
            </div>

            {supplyError && (
              <p className="map-note error-text">
                {supplyError}
              </p>
            )}

            {error && (
              <p className="map-status error-text">
                {error}
              </p>
            )}

            {!error && !mapInfo && (
              <p className="map-status">Loading map...</p>
            )}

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
        )}

        {/* NEW NGO VERIFICATION SECTION */}
        {activeSection === 'ngos' && (
          <NGOVerification />
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;
