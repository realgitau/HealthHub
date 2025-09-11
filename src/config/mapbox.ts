import Mapbox from '@rnmapbox/maps';

// Mapbox configuration
export const MAPBOX_ACCESS_TOKEN = 'pk.eyJ1Ijoic2FpZ2VzcnIiLCJhIjoiY21kdXJtNjNqMWV4ZjJ3cXZ4cmxoaWdvdiJ9.gSj_wtPtivEblVSXOxVaqA';
export const MAPBOX_SECRET_TOKEN = 'sk.eyJ1Ijoic2FpZ2VzcnIiLCJhIjoiY21mZjUwdDltMGV3bjJqcjlybjB6ZGVlcSJ9.9t6zaGw8nBoKVWw-oKEDVQ';

// Initialize Mapbox
Mapbox.setAccessToken(MAPBOX_ACCESS_TOKEN);

// Nairobi coordinates (default location)
export const NAIROBI_COORDINATES = {
  latitude: -1.286389,
  longitude: 36.817223,
};

// Default map settings
export const DEFAULT_MAP_SETTINGS = {
  zoomLevel: 11,
  pitch: 0,
  heading: 0,
};

// Map styles
export const MAP_STYLES = {
  light: 'mapbox://styles/mapbox/light-v11',
  dark: 'mapbox://styles/mapbox/dark-v11',
  streets: 'mapbox://styles/mapbox/streets-v12',
  satellite: 'mapbox://styles/mapbox/satellite-v9',
};

export default Mapbox;
