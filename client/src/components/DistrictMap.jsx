import { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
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

// Shows the map centred on the given point, with the district boundary if we have it.
// Markers for schools will be added inside <MapContainer> in the next step.
function DistrictMap({ center, zoom, boundary }) {
  return (
    <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="district-map">
      {/* OpenStreetMap's own tiles: free and no API key needed */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />

      {boundary && <GeoJSON data={boundary} style={boundaryStyle} />}
      {boundary && <FitToBoundary boundary={boundary} />}
    </MapContainer>
  );
}

export default DistrictMap;