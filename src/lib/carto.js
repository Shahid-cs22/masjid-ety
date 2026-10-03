/**
 * CARTO Voyager Basemap Tile Service Utility
 * Centralizes CARTO Voyager tile URL construction, authentication via VITE_CARTO_API_KEY,
 * max zoom, and required CARTO + OpenStreetMap attribution.
 */

const DEFAULT_CARTO_VOYAGER_BASE = 'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';

/**
 * Returns CARTO Voyager tile configuration for Leaflet TileLayer.
 * Constructs the tile URL with the API key query parameter: ?key={API_KEY}
 *
 * @returns {{ tileUrl: string, maxZoom: number, attribution: string }}
 */
export function getCartoTileConfig() {
  const cartoApiKey = (import.meta.env.VITE_CARTO_API_KEY || '').trim();
  const baseUrl = (import.meta.env.VITE_CARTO_BASE_URL || DEFAULT_CARTO_VOYAGER_BASE).trim();

  const cartoTileUrl = cartoApiKey
    ? `${baseUrl}?key=${encodeURIComponent(cartoApiKey)}`
    : baseUrl;

  return {
    tileUrl: cartoTileUrl,
    maxZoom: 20,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
  };
}
