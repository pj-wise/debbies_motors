import { areasServed, serviceCentre, type Area } from "@/content/areas";

const R_MILES = 3958.8;
const rad = (d: number) => (d * Math.PI) / 180;

/** Great-circle distance in miles from the Beverly Hills centre. */
export function milesFromCentre({ lat, lng }: Pick<Area, "lat" | "lng">) {
  const dLat = rad(lat - serviceCentre.lat);
  const dLng = rad(lng - serviceCentre.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(serviceCentre.lat)) * Math.cos(rad(lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R_MILES * Math.asin(Math.sqrt(h));
}

/** Initial bearing in degrees clockwise from north. */
export function bearingFromCentre({ lat, lng }: Pick<Area, "lat" | "lng">) {
  const y = Math.sin(rad(lng - serviceCentre.lng)) * Math.cos(rad(lat));
  const x =
    Math.cos(rad(serviceCentre.lat)) * Math.sin(rad(lat)) -
    Math.sin(rad(serviceCentre.lat)) * Math.cos(rad(lat)) * Math.cos(rad(lng - serviceCentre.lng));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export const areasByDistance = areasServed
  .map((a) => ({ ...a, miles: milesFromCentre(a), bearing: bearingFromCentre(a) }))
  .sort((a, b) => a.miles - b.miles);
