// Downloads the boundary (outline) of a district from OpenStreetMap using its relation id.
// Returns a GeoJSON shape, or null if it could not be downloaded.
async function fetchDistrictBoundary(relationId) {
  try {
    const url =
      'https://nominatim.openstreetmap.org/lookup' +
      `?osm_ids=R${relationId}&format=geojson&polygon_geojson=1&polygon_threshold=0.0005`;

    const response = await fetch(url, {
      // OpenStreetMap asks every app to identify itself
      headers: { 'User-Agent': 'UtkarshApp/1.0 (student project)' },
      signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) {
      console.warn(`Could not fetch district boundary (HTTP ${response.status})`);
      return null;
    }

    const data = await response.json();
    const geometry = data.features && data.features[0] && data.features[0].geometry;

    if (geometry && (geometry.type === 'Polygon' || geometry.type === 'MultiPolygon')) {
      return geometry;
    }
    console.warn('Could not fetch district boundary: no polygon found for relation', relationId);
    return null;
  } catch (err) {
    console.warn('Could not fetch district boundary:', err.message);
    return null;
  }
}

module.exports = { fetchDistrictBoundary };