/**
 * Gujarat State 3D Connectivity Map Data & Coordinates.
 * Matches the reference Gujarat connectivity diagram exactly.
 */

const ORIGIN_U = 50
const ORIGIN_V = 48
const SCALE_X = 0.24
const SCALE_Y = 0.175

/**
 * Converts reference-image percentage coordinates (u: 0..100, v: 0..100)
 * into 2D map plane coordinates (x, y).
 */
export function uvToMapXY([u, v]) {
  return [(u - ORIGIN_U) * SCALE_X, (ORIGIN_V - v) * SCALE_Y]
}

/**
 * Gujarat state outer silhouette (Kutch, Gulf of Kutch, Saurashtra,
 * Gulf of Khambhat, and Mainland Gujarat).
 */
export const GUJARAT_POLYGON_UV = [
  // North Kutch
  [14.2, 29.0],
  [18.5, 25.2],
  [23.5, 22.8],
  [29.5, 21.8],
  [36.5, 21.5],
  [41.5, 19.5],
  [44.0, 23.0],
  // North Gujarat border -> Banaskantha -> Sabarkantha -> Aravalli
  [48.0, 20.5],
  [52.5, 14.5],
  [56.5, 12.0],
  [60.5, 11.5],
  [63.0, 15.0],
  [67.5, 18.5],
  [71.5, 22.0],
  // East Gujarat (Dahod, Panchmahal, Chhota Udaipur)
  [74.5, 27.5],
  [78.5, 31.5],
  [82.5, 36.5],
  [83.5, 42.0],
  [80.5, 46.5],
  [76.5, 51.0],
  [74.0, 56.5],
  [75.5, 62.5],
  [73.0, 68.0],
  // South Gujarat (Surat, Navsari, Valsad)
  [69.5, 73.5],
  [66.5, 79.5],
  [62.5, 83.5],
  [58.5, 84.0],
  [56.5, 79.5],
  [57.5, 74.0],
  // Gulf of Khambhat coast up to Dholera
  [56.0, 68.5],
  [53.8, 62.0],
  [51.5, 56.5],
  [49.5, 55.2],
  [48.2, 57.5],
  [46.5, 63.0],
  // Saurashtra East & South coast (Bhavnagar, Diu, Somnath, Porbandar)
  [44.0, 68.5],
  [39.5, 72.5],
  [34.5, 73.5],
  [28.5, 71.0],
  [23.5, 66.0],
  [19.5, 59.5],
  [18.5, 53.5],
  // Gulf of Kutch south shore
  [23.5, 50.5],
  [28.5, 47.0],
  [33.0, 44.5],
  [34.5, 42.0],
  [30.0, 40.5],
  // Gulf of Kutch north shore (Kutch south edge)
  [23.5, 41.5],
  [18.0, 38.5],
  [14.5, 34.0],
]

/**
 * Gulf of Kutch water inlet polygon.
 */
export const GULF_KUTCH_UV = [
  [19.0, 41.0],
  [25.0, 42.2],
  [33.5, 41.8],
  [34.2, 44.5],
  [28.5, 47.0],
  [23.5, 50.5],
  [18.2, 52.5],
  [17.0, 46.5],
]

/**
 * Gulf of Khambhat water inlet polygon.
 */
export const GULF_KHAMBHAT_UV = [
  [48.5, 56.5],
  [51.5, 56.0],
  [54.2, 62.5],
  [56.5, 69.0],
  [57.0, 76.0],
  [51.5, 77.5],
  [47.0, 72.0],
  [45.5, 64.5],
]

export const DHOLERA_UV = [49.0, 54.5]

export const CITIES = [
  { id: 'dholera', label: 'DHOLERA', uv: DHOLERA_UV, isHub: true, labelPos: 'right' },
  { id: 'ahmedabad', label: 'AHMEDABAD', uv: [52.5, 41.5], isHub: false, labelPos: 'top' },
  { id: 'rajkot', label: 'RAJKOT', uv: [37.5, 52.5], isHub: false, labelPos: 'top' },
  { id: 'bhavnagar', label: 'BHAVNAGAR', uv: [45.0, 64.0], isHub: false, labelPos: 'bottom' },
  { id: 'surat', label: 'SURAT', uv: [61.5, 77.5], isHub: false, labelPos: 'top' },
]

export const GUJARAT_LABEL_UV = [31.5, 33.5]

/**
 * Four exact connectivity curves radiating from Dholera to the 4 navy-gold icons.
 */
export const CONNECTIVITY_ROUTES = [
  {
    id: 'air',
    mode: 'Air',
    title: 'Air Connectivity',
    pointsUV: [
      DHOLERA_UV,
      [53.0, 35.0],
      [56.2, 22.0],
      [59.0, 11.5],
    ],
    elevations: [0.58, 1.45, 1.55, 0.72],
    badgeUV: [59.0, 11.5],
    color: '#ff7eb9',
  },
  {
    id: 'road',
    mode: 'Road',
    title: 'Highway Connectivity',
    pointsUV: [
      DHOLERA_UV,
      [59.0, 44.5],
      [68.5, 37.5],
      [77.5, 33.0],
    ],
    elevations: [0.56, 0.56, 0.56, 0.62],
    badgeUV: [77.5, 33.0],
    color: '#18181b',
  },
  {
    id: 'rail',
    mode: 'Rail',
    title: 'Metro Rail Connectivity',
    pointsUV: [
      DHOLERA_UV,
      [58.0, 57.5],
      [66.5, 61.5],
      [74.5, 64.5],
    ],
    elevations: [0.56, 0.56, 0.56, 0.62],
    badgeUV: [74.5, 64.5],
    color: '#cb8cf5',
  },
  {
    id: 'sea',
    mode: 'Sea',
    title: 'Port Connectivity',
    pointsUV: [
      DHOLERA_UV,
      [39.5, 65.5],
      [30.5, 73.5],
      [22.0, 80.0],
    ],
    elevations: [0.58, 0.58, 0.52, 0.56],
    badgeUV: [22.0, 80.0],
    color: '#64c8f0',
  },
]
