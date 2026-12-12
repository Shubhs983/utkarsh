import { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, GeoJSON, Marker, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; // Leaflet needs its own CSS to draw the map correctly
import { STATUS } from '../../utils/statusInfo.js';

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

// Clicking an empty part of the map clears the selected school.
function ClearOnMapClick({ onClear }) {
  useMapEvents({ click: onClear });
  return null;
}

// When a school is chosen from the list, move the map to that school.
function FlyToSchool({ focus, schools }) {
  const map = useMap();
  useEffect(() => {
    if (!focus) return;
    const school = schools.find((s) => s.id === focus.id);
    if (school) {
      map.flyTo([school.latitude, school.longitude], Math.max(map.getZoom(), 13), { duration: 0.8 });
    }
  }, [focus, map, schools]);
  return null;
}

// Style of the district outline (palette: purple line, light orchid fill)
const boundaryStyle = {
  color: '#803385',
  weight: 3,
  fillColor: '#a84ba2',
  fillOpacity: 0.08
};

// Builds a map-pin marker in any colour and size (drawn as SVG, so no image files are needed).
function makePinIcon(color, scale = 1) {
  const width = 30 * scale;
  const height = 40 * scale;
  return L.divIcon({
    className: 'school-pin',
    html: `
      <svg width="${width}" height="${height}" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 1C7.3 1 1 7.3 1 15c0 10.5 14 24 14 24s14-13.5 14-24C29 7.3 22.7 1 15 1z"
              fill="${color}" stroke="#ffffff" stroke-width="2"/>
        <circle cx="15" cy="15" r="5.5" fill="#ffffff"/>
      </svg>`,
    iconSize: [width, height],
    iconAnchor: [width / 2, height],      // the tip of the pin sits exactly on the school's location
    tooltipAnchor: [0, -(height - 6)]     // the name label appears just above the pin
  });
}

// Every pin comes in two sizes: normal, and bigger (for the selected school)
const PIN_COLORS = {
  grey: '#6b7280',                        // "Government schools" button: every school is grey
  good: STATUS.good.color,                // "Supply status" button: colour depends on the status
  low: STATUS.low.color,
  critical: STATUS.critical.color,
  nodata: STATUS.nodata.color
};
const pins = {};
for (const [name, color] of Object.entries(PIN_COLORS)) {
  pins[name] = { normal: makePinIcon(color), selected: makePinIcon(color, 1.3) };
}

// mode: 'none' (no markers) | 'all' (grey markers) | 'supply' (coloured markers)
function DistrictMap({ center, zoom, boundary, mode, markers, allSchools, selectedId, focus, onSelect, onClear }) {
  const supplyMode = mode === 'supply';

  // The school chosen in the list is always drawn, even when the marker buttons are off
  const drawn = mode === 'none' ? [] : markers;
  const selectedSchool = allSchools.find((s) => s.id === selectedId);
  const selectedHidden = selectedSchool && !drawn.some((s) => s.id === selectedId);
  const toDraw = selectedHidden ? [...drawn, selectedSchool] : drawn;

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
        <ClearOnMapClick onClear={onClear} />
        <FlyToSchool focus={focus} schools={allSchools} />

        {/* One marker per school: hover shows the name, click selects the school */}
        {toDraw.map((school) => {
          const isSelected = school.id === selectedId;
          const pinName = supplyMode ? (STATUS[school.status] ? school.status : 'nodata') : 'grey';
          return (
            <Marker
              key={`${mode}-${school.id}`}
              position={[school.latitude, school.longitude]}
              icon={isSelected ? pins[pinName].selected : pins[pinName].normal}
              zIndexOffset={isSelected ? 1000 : 0}
              eventHandlers={{ click: () => onSelect(school.id) }}
            >
              <Tooltip direction="top">{school.name}</Tooltip>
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