import { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; // Leaflet needs its own CSS to draw the map correctly

// Zooms the map so the whole district boundary fits on the screen.
function FitToBoundary({ boundary }) {
  const map = useMap();
  useEffect(() => {
    const bounds = L.geoJSON(boundary).getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [24, 24] });
    }
  }, [boundary, map]);
  return null;
}

// Style of the district outline (palette: purple line, light orchid fill)
const boundaryStyle = {
  color: '#803385',
  weight: 3,
  fillColor: '#a84ba2',
  fillOpacity: 0.08
};

// Builds a map-pin marker in any colour (drawn as SVG, so no image files are needed).
function makePinIcon(color) {
  return L.divIcon({
    className: 'school-pin',
    html: `
      <svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 1C7.3 1 1 7.3 1 15c0 10.5 14 24 14 24s14-13.5 14-24C29 7.3 22.7 1 15 1z"
              fill="${color}" stroke="#ffffff" stroke-width="2"/>
        <circle cx="15" cy="15" r="5.5" fill="#ffffff"/>
      </svg>`,
    iconSize: [30, 40],
    iconAnchor: [15, 40],   // the tip of the pin sits exactly on the school's location
    popupAnchor: [0, -36]   // the popup opens just above the pin
  });
}

// Colour and wording for each supply status (the status itself is worked out by the backend)
const STATUS = {
  good:     { color: '#2e9e5b', label: 'Well supplied' },
  low:      { color: '#f59e0b', label: 'Low on some items' },
  critical: { color: '#dc2626', label: 'Critical shortage' },
  nodata:   { color: '#9ca3af', label: 'No supply data' }
};

const greyPin = makePinIcon('#6b7280'); // "Government schools" button: every school is grey
const statusPins = {};                  // "Supply status" button: colour depends on the status
for (const [key, info] of Object.entries(STATUS)) {
  statusPins[key] = makePinIcon(info.color);
}

// mode: 'none' (no markers) | 'all' (grey markers) | 'supply' (coloured markers)
function DistrictMap({ center, zoom, boundary, mode, markers, totalItems }) {
  const supplyMode = mode === 'supply';

  return (
    <div className="map-wrap">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="district-map">
        {/* OpenStreetMap's own tiles: free and no API key needed */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />

        {boundary && <GeoJSON data={boundary} style={boundaryStyle} />}
        {boundary && <FitToBoundary boundary={boundary} />}

        {/* One marker per school */}
        {mode !== 'none' &&
          markers.map((school) => {
            const status = STATUS[school.status] ? school.status : 'nodata';
            return (
              <Marker
                key={`${mode}-${school.id}`}
                position={[school.latitude, school.longitude]}
                icon={supplyMode ? statusPins[status] : greyPin}
              >
                <Popup>
                  <div className="school-popup">
                    <strong>{school.name}</strong>
                    <span>{school.district}, {school.state}</span>

                    {supplyMode && (
                      <>
                        <span className={`status-chip ${status}`}>{STATUS[status].label}</span>
                        {status !== 'nodata' && (
                          <span>
                            {school.shortageCount === 0
                              ? 'All items meet the minimum'
                              : `${school.shortageCount} of ${totalItems} items below minimum`}
                          </span>
                        )}
                        {school.shortages && school.shortages.length > 0 && (
                          <ul>
                            {school.shortages.map((item) => (
                              <li key={item.name}>
                                {item.name}: {item.quantity} / {item.minQuantity} {item.unit}
                              </li>
                            ))}
                            {school.shortageCount > school.shortages.length && (
                              <li>+ {school.shortageCount - school.shortages.length} more</li>
                            )}
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
      </MapContainer>

      {/* Colour guide - only needed for the coloured markers */}
      {supplyMode && (
        <div className="map-legend">
          <h5>Supply status</h5>
          {Object.entries(STATUS).map(([key, info]) => (
            <div className="legend-row" key={key}>
              <span className="legend-dot" style={{ background: info.color }} />
              {info.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DistrictMap;