/**
 * ============================================================================
 * INTERACTIVE PROPERTY MAP CONFIGURATION
 * ============================================================================
 * 
 * Change MAP_DEFAULT_CENTER to change the location shown when the map first opens.
 * 
 * Initial Coordinates:
 * - Initial latitude  : MAP_DEFAULT_CENTER[0] (e.g. 10.95)
 * - Initial longitude : MAP_DEFAULT_CENTER[1] (e.g. 76.98)
 * 
 * Currently set to Coimbatore & Western Tamil Nadu growth corridor.
 * If you want the map to initially show another place (e.g. Chennai, Pollachi, Bangalore),
 * you only need to change this one configuration array.
 */
export const MAP_DEFAULT_CENTER: [number, number] = [10.95, 76.98];

/**
 * MAP ZOOM / DISTANCE
 * 
 * Controls the initial viewing distance/altitude when the map loads:
 * - Higher zoom number = closer view (e.g. 13-15 for street/neighborhood level)
 * - Lower zoom number = wider/farther view (e.g. 9-11 for district/regional view)
 * 
 * Change MAP_DEFAULT_ZOOM to change the initial viewing distance.
 */
export const MAP_DEFAULT_ZOOM: number = 10;

/**
 * Zoom level when a property pin or card is selected/clicked.
 * Higher number = closer view (16 = street/plot level view with surrounding roads).
 */
export const MAP_FOCUS_ZOOM: number = 16;

/**
 * High-speed, ultra-reliable Tile Layer configurations
 * Works across all networks globally with instant loading and crystal-clear imagery.
 */
export const MAP_TILE_LAYERS = {
  satellite: {
    name: "Satellite",
    url: "https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
    subdomains: ["0", "1", "2", "3"],
    attribution: "&copy; Google Maps Imagery",
    maxZoom: 20,
  },
  streets: {
    name: "Street Map",
    url: "https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
    subdomains: ["0", "1", "2", "3"],
    attribution: "&copy; Google Maps",
    maxZoom: 20,
  },
};
