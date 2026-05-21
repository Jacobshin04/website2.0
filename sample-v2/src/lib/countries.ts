// Country / city pins for the Globe. Coordinates are capital city or representative city.
export type Pin = {
  name: string;
  lat: number;
  lng: number;
  type: "country" | "city";
  size?: number;
  color?: string;
};

export const lived: Pin[] = [
  { name: "Berkeley, CA (UC Berkeley)", lat: 37.8716, lng: -122.2727, type: "city", size: 1.4 },
  { name: "Fullerton, CA (Fullerton College)", lat: 33.8703, lng: -117.9253, type: "city", size: 1.0 },
  { name: "Yongin, South Korea", lat: 37.2411, lng: 127.1776, type: "city", size: 1.2 },
  { name: "Seoul, South Korea", lat: 37.5665, lng: 126.978, type: "city", size: 1.4 },
];

export const countries: Pin[] = [
  // Asia
  { name: "China", lat: 35.8617, lng: 104.1954, type: "country" },
  { name: "Hong Kong (SAR)", lat: 22.3193, lng: 114.1694, type: "country" },
  { name: "Macao (SAR)", lat: 22.1987, lng: 113.5439, type: "country" },
  { name: "Indonesia", lat: -0.7893, lng: 113.9213, type: "country" },
  { name: "Israel", lat: 31.0461, lng: 34.8516, type: "country" },
  { name: "Japan", lat: 36.2048, lng: 138.2529, type: "country" },
  { name: "Malaysia", lat: 4.2105, lng: 101.9758, type: "country" },
  { name: "Palestine", lat: 31.9522, lng: 35.2332, type: "country" },
  { name: "Philippines", lat: 12.8797, lng: 121.774, type: "country" },
  { name: "Saudi Arabia", lat: 23.8859, lng: 45.0792, type: "country" },
  { name: "Singapore", lat: 1.3521, lng: 103.8198, type: "country" },
  { name: "South Korea", lat: 35.9078, lng: 127.7669, type: "country" },
  { name: "Taiwan", lat: 23.6978, lng: 120.9605, type: "country" },
  { name: "Thailand", lat: 15.87, lng: 100.9925, type: "country" },
  { name: "Turkey", lat: 38.9637, lng: 35.2433, type: "country" },
  { name: "United Arab Emirates", lat: 23.4241, lng: 53.8478, type: "country" },
  { name: "Vietnam", lat: 14.0583, lng: 108.2772, type: "country" },
  // Europe
  { name: "Belgium", lat: 50.5039, lng: 4.4699, type: "country" },
  { name: "France", lat: 46.2276, lng: 2.2137, type: "country" },
  { name: "Germany", lat: 51.1657, lng: 10.4515, type: "country" },
  { name: "United Kingdom", lat: 55.3781, lng: -3.436, type: "country" },
  // (England + Wales sub-pins covered by UK pin)
  // North America
  { name: "Canada", lat: 56.1304, lng: -106.3468, type: "country" },
  { name: "Mexico", lat: 23.6345, lng: -102.5528, type: "country" },
  { name: "United States of America", lat: 37.0902, lng: -95.7129, type: "country" },
];

export const allPins: Pin[] = [...lived, ...countries];

// Chronological geographic path between lived places, visualized as arcs on the globe.
// Seoul → Yongin → Fullerton → Berkeley
export const livedArcs: { from: [number, number]; to: [number, number] }[] = [
  { from: [37.5665, 126.978], to: [37.2411, 127.1776] }, // Seoul → Yongin
  { from: [37.2411, 127.1776], to: [33.8703, -117.9253] }, // Yongin → Fullerton
  { from: [33.8703, -117.9253], to: [37.8716, -122.2727] }, // Fullerton → Berkeley
];
