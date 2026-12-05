import { useState, useEffect } from 'react';
import LogoMark from './Logo.jsx';
import DistrictMap from './DistrictMap.jsx';

// Administration dashboard - TEMPLATE 2: top navbar + gradient header band + overlapping content card.
// It shows the map of the district that belongs to the logged-in admin.
function AdminDashboard({ user, onLogout }) {
  const initial = user.username.charAt(0).toUpperCase();

  const [mapInfo, setMapInfo] = useState(null); // { district, state, center, zoom }
  const [error, setError] = useState('');

  // Ask the backend which district this admin manages (runs once when the dashboard opens)
  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/admin/map', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setMapInfo(data))
      .catch(() => setError('Could not load the district map.'));
  }, []);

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
            <h4>District map</h4>
            {mapInfo && <span>{mapInfo.district}</span>}
          </div>

          {error && <p className="map-status error-text">{error}</p>}
          {!error && !mapInfo && <p className="map-status">Loading map...</p>}
          {mapInfo && (
            <DistrictMap
              key={mapInfo.district}
              center={mapInfo.center}
              zoom={mapInfo.zoom}
              boundary={mapInfo.boundary}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;