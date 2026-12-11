/**
 * Service area. The 15-mile radius comes from the existing site's FAQ
 * ("I normally work 15 miles around Beverly Hills"). Neighbourhood centroids are
 * approximate; distances and bearings are computed in lib/geo.ts, not hand-typed.
 */

export const serviceCentre = { name: "Beverly Hills", lat: 34.0736, lng: -118.4004 };
export const serviceRadiusMiles = 15;

export type Area = { name: string; lat: number; lng: number };

/** Neighbourhoods inside the 15-mile mobile radius. */
export const areasServed: Area[] = [
  { name: "Century City", lat: 34.0577, lng: -118.4163 },
  { name: "Holmby Hills", lat: 34.079, lng: -118.425 },
  { name: "Westwood", lat: 34.0561, lng: -118.4297 },
  { name: "West Hollywood", lat: 34.09, lng: -118.3617 },
  { name: "Culver City", lat: 34.0211, lng: -118.3965 },
  { name: "Bel Air", lat: 34.1002, lng: -118.4595 },
  { name: "Hancock Park", lat: 34.0726, lng: -118.3253 },
  { name: "Brentwood", lat: 34.052, lng: -118.4732 },
  { name: "Studio City", lat: 34.1396, lng: -118.387 },
  { name: "Hollywood Hills", lat: 34.13, lng: -118.35 },
  { name: "Sherman Oaks", lat: 34.1508, lng: -118.449 },
  { name: "Toluca Lake", lat: 34.152, lng: -118.354 },
  { name: "Santa Monica", lat: 34.0195, lng: -118.4912 },
  { name: "Los Feliz", lat: 34.1063, lng: -118.2848 },
  { name: "Marina del Rey", lat: 33.9803, lng: -118.4517 },
  { name: "Venice", lat: 33.985, lng: -118.4695 },
  { name: "Pacific Palisades", lat: 34.0481, lng: -118.5265 },
  { name: "Encino", lat: 34.1592, lng: -118.5012 },
  { name: "Downtown Los Angeles", lat: 34.0407, lng: -118.2468 },
];

/** Just beyond the radius: served on request (per the FAQ). */
export const areasOnRequest = ["Malibu", "Calabasas", "Pasadena"];
