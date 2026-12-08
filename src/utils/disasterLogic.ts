import {
  DisasterProfile,
  DemoAlert,
  EvacuationLocation,
  PreparednessChecklistItem,
} from '../data/projectData';

export interface MinimalFeedbackValues {
  name: string;
  awareOfServices: string;
  suggestions: string;
}

export interface MinimalFeedbackValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof MinimalFeedbackValues, string>>;
}

export type FacilityFilterType = 'all' | 'safe-zones' | 'hospitals';

export interface DiscoveredFacility {
  id: string;
  name: string;
  kind: 'safe-zone' | 'hospital';
  isVerifiedShelter: boolean;
  categoryLabel: string;
  verificationBadge: string;
  address: string;
  lat: number;
  lng: number;
  distanceKm: number;
  phone?: string;
  hasEmergencyTag?: boolean;
  priorityScore: number;
}

export interface RawOverpassElement {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

export interface PhotonGeoJsonFeature {
  geometry?: {
    coordinates?: [number, number];
  };
  properties?: {
    osm_id?: number;
    osm_type?: string;
    osm_key?: string;
    osm_value?: string;
    name?: string;
    street?: string;
    district?: string;
    city?: string;
    county?: string;
    state?: string;
    postcode?: string;
    countrycode?: string;
  };
}

/**
 * Calculates great-circle distance between two coordinates in kilometers using the Haversine formula.
 */
export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Computes a geographic bounding box (south, west, north, east) around a center coordinate.
 */
export function computeBoundingBox(
  lat: number,
  lng: number,
  radiusKm = 10
): { south: number; west: number; north: number; east: number } {
  const latDelta = radiusKm / 111.0;
  const cosLat = Math.max(0.2, Math.cos((lat * Math.PI) / 180));
  const lngDelta = radiusKm / (111.0 * cosLat);

  const round4 = (n: number) => Math.round(n * 10000) / 10000;
  return {
    south: round4(lat - latDelta),
    west: round4(lng - lngDelta),
    north: round4(lat + latDelta),
    east: round4(lng + lngDelta),
  };
}

/**
 * Builds a fast, spatially indexed Overpass QL query using a global [bbox:...] header
 * and node/way (nw) filters with ["name"] indexing.
 */
export function buildOverpassBboxQuery(
  lat: number,
  lng: number,
  radiusKm = 10
): string {
  const { south, west, north, east } = computeBoundingBox(lat, lng, radiusKm);
  return `[out:json][timeout:10][bbox:${south},${west},${north},${east}];(nw["emergency"="shelter"]["name"];nw["emergency"="assembly_point"]["name"];nw["social_facility"="shelter"]["name"];nw["leisure"="stadium"]["name"];nw["amenity"="townhall"]["name"];nw["amenity"="community_centre"]["name"];nw["amenity"="hospital"]["name"];nw["healthcare"="hospital"]["name"];);out center 60;`;
}

const NON_FACILITY_OSM_KEYS = new Set([
  'highway',
  'railway',
  'waterway',
  'boundary',
  'place',
  'natural',
  'landuse',
]);

/**
 * Converts OpenStreetMap Photon GeoJSON features into RawOverpassElement objects,
 * filtering strictly to within maxRadiusKm of the searched location in India
 * and excluding roads, boundaries, or non-facility features.
 */
export function convertPhotonFeaturesToOverpassElements(
  features: PhotonGeoJsonFeature[],
  centerLat: number,
  centerLng: number,
  maxRadiusKm = 25,
  defaultClassification?: 'hospital' | 'safe-zone'
): RawOverpassElement[] {
  const elements: RawOverpassElement[] = [];

  for (const feat of features) {
    const coords = feat.geometry?.coordinates;
    const props = feat.properties;
    if (!coords || coords.length < 2 || !props || !props.name) continue;

    const osmKey = (props.osm_key || '').toLowerCase();
    const osmVal = (props.osm_value || '').toLowerCase();
    if (NON_FACILITY_OSM_KEYS.has(osmKey)) continue;

    const lng = Number(coords[0]);
    const lat = Number(coords[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    if (props.countrycode && props.countrycode.toUpperCase() !== 'IN') {
      continue;
    }

    const dist = calculateDistanceKm(centerLat, centerLng, lat, lng);
    if (dist > maxRadiusKm) continue;

    const lowerName = props.name.toLowerCase();

    if (defaultClassification === 'hospital') {
      const isMedicalFeature =
        osmVal === 'hospital' ||
        osmVal === 'clinic' ||
        osmVal === 'doctors' ||
        lowerName.includes('hospital') ||
        lowerName.includes('medical') ||
        lowerName.includes('health') ||
        lowerName.includes('nursing') ||
        lowerName.includes('clinic');
      if (!isMedicalFeature) continue;
    } else if (defaultClassification === 'safe-zone') {
      // Never classify a hospital as a safe-zone
      if (
        osmVal === 'hospital' ||
        lowerName.includes('hospital') ||
        lowerName.includes('clinic')
      ) {
        continue;
      }
      const isSafeZoneFeature =
        osmVal === 'stadium' ||
        osmVal === 'sports_centre' ||
        osmVal === 'pitch' ||
        osmVal === 'park' ||
        osmVal === 'townhall' ||
        osmVal === 'community_centre' ||
        osmVal === 'public' ||
        osmVal === 'civic' ||
        osmVal === 'shelter' ||
        osmVal === 'assembly_point' ||
        osmVal === 'college' ||
        osmVal === 'university' ||
        lowerName.includes('stadium') ||
        lowerName.includes('ground') ||
        lowerName.includes('hall') ||
        lowerName.includes('centre') ||
        lowerName.includes('center') ||
        lowerName.includes('complex') ||
        lowerName.includes('shelter') ||
        lowerName.includes('maidan') ||
        lowerName.includes('bhavan') ||
        lowerName.includes('auditorium') ||
        lowerName.includes('college');
      if (!isSafeZoneFeature) continue;
    }

    const tags: Record<string, string> = {
      name: props.name,
    };

    if (props.osm_key && props.osm_value) {
      tags[props.osm_key] = props.osm_value;
    }

    if (defaultClassification === 'hospital' && !tags.amenity && !tags.healthcare) {
      tags.amenity = 'hospital';
    } else if (
      defaultClassification === 'safe-zone' &&
      !tags.emergency &&
      !tags.leisure &&
      !tags.amenity
    ) {
      tags.leisure = 'stadium';
    }

    if (props.street) tags['addr:street'] = props.street;
    if (props.district) tags['addr:suburb'] = props.district;
    if (props.city || props.county) tags['addr:city'] = props.city || props.county || '';
    if (props.state) tags['addr:state'] = props.state;
    if (props.postcode) tags['addr:postcode'] = props.postcode;

    const osmType =
      props.osm_type === 'W' ? 'way' : props.osm_type === 'R' ? 'relation' : 'node';

    elements.push({
      type: osmType,
      id: props.osm_id || Math.abs(Math.round(lat * 100000 + lng * 100000)),
      lat,
      lon: lng,
      tags,
    });
  }

  return elements;
}

/**
 * Formats an address from real OpenStreetMap tags without inventing fake street names.
 */
export function formatOsmAddress(
  tags: Record<string, string>,
  fallbackLocality: string
): string {
  const parts: string[] = [];
  const street =
    tags['addr:street'] ||
    tags['addr:place'] ||
    tags['addr:suburb'] ||
    tags['addr:neighbourhood'] ||
    tags['addr:hamlet'];
  const housenumber = tags['addr:housenumber'];
  const city =
    tags['addr:city'] ||
    tags['addr:town'] ||
    tags['addr:County'] ||
    tags['addr:district'] ||
    tags['addr:state_district'];
  const state = tags['addr:state'];
  const postcode = tags['addr:postcode'];

  if (housenumber && street) {
    parts.push(`${housenumber}, ${street}`);
  } else if (street) {
    parts.push(street);
  }

  if (city) {
    parts.push(city);
  }
  if (state) {
    parts.push(state);
  }
  if (postcode) {
    parts.push(postcode);
  }

  if (parts.length === 0) {
    return fallbackLocality;
  }

  // Append fallback locality if only a street name was present
  if (
    parts.length === 1 &&
    fallbackLocality &&
    !parts[0].toLowerCase().includes(fallbackLocality.toLowerCase())
  ) {
    parts.push(fallbackLocality);
  }

  return parts.join(', ');
}

/**
 * Parses raw Overpass API elements into prioritized Safe Zones (distinguishing verified shelters
 * from potential public assembly locations) and Hospitals (prioritizing government, district,
 * teaching hospitals, and emergency services).
 */
export function parseOverpassFacilities(
  elements: RawOverpassElement[],
  centerLat: number,
  centerLng: number,
  localityLabel: string,
  maxPerCategory = 3
): {
  verifiedShelters: DiscoveredFacility[];
  potentialAssemblyZones: DiscoveredFacility[];
  hospitals: DiscoveredFacility[];
} {
  const verifiedShelters: DiscoveredFacility[] = [];
  const potentialAssemblyZones: DiscoveredFacility[] = [];
  const hospitals: DiscoveredFacility[] = [];

  const seenHospitalNames = new Set<string>();
  const seenZoneNames = new Set<string>();

  const GENERIC_PLACEHOLDER_NAMES = new Set([
    'hospital',
    'clinic',
    'dispensary',
    'medical',
    'health centre',
    'health center',
    'stadium',
    'ground',
    'sports ground',
    'playground',
    'park',
    'town hall',
    'townhall',
    'community hall',
    'community centre',
    'shelter',
  ]);

  for (const el of elements) {
    const tags = el.tags || {};
    const name = (tags['name:en'] || tags.name || '').trim();
    if (!name) continue;
    const lowerName = name.toLowerCase();
    if (GENERIC_PLACEHOLDER_NAMES.has(lowerName) || name.length < 3) continue;

    const lat = el.lat ?? el.center?.lat;
    const lng = el.lon ?? el.center?.lon;
    if (typeof lat !== 'number' || typeof lng !== 'number') continue;

    const distanceKm = calculateDistanceKm(centerLat, centerLng, lat, lng);
    const address = formatOsmAddress(tags, localityLabel);
    const rawPhone = (tags['contact:phone'] || tags.phone || '').trim();
    const verifiedPhone = rawPhone.length >= 3 ? rawPhone : undefined;

    // 1. Check if Hospital / Medical Facility (Never classify a hospital as an evacuation shelter)
    const isHospital =
      tags.amenity === 'hospital' ||
      tags.healthcare === 'hospital' ||
      lowerName.includes('hospital') ||
      lowerName.includes('medical college') ||
      lowerName.includes('health centre');

    if (isHospital) {
      const normalizedKey = lowerName.replace(/[^a-z0-9]/g, '');
      if (seenHospitalNames.has(normalizedKey)) continue;
      seenHospitalNames.add(normalizedKey);

      const isGovtOrDistrict =
        lowerName.includes('government') ||
        lowerName.includes('govt') ||
        lowerName.includes('district') ||
        lowerName.includes('general hospital') ||
        lowerName.includes('civil hospital') ||
        lowerName.includes('taluk') ||
        tags['operator:type'] === 'government' ||
        tags['operator:type'] === 'public';

      const isTeaching =
        lowerName.includes('medical college') ||
        lowerName.includes('institute of medical') ||
        lowerName.includes('teaching') ||
        lowerName.includes('aiims') ||
        lowerName.includes('hims') ||
        lowerName.includes('mims') ||
        lowerName.includes('kmc') ||
        lowerName.includes('victoria');

      const hasEmergency = tags.emergency === 'yes';

      let categoryLabel = 'Emergency & General Hospital';
      let priorityScore = 10;

      if (isTeaching) {
        categoryLabel = 'Medical College & Teaching Hospital';
        priorityScore = 40;
      } else if (isGovtOrDistrict) {
        categoryLabel = 'Government / District Hospital';
        priorityScore = 35;
      } else if (hasEmergency) {
        categoryLabel = '24/7 Emergency Medical Facility';
        priorityScore = 25;
      }

      if (hasEmergency) priorityScore += 5;

      hospitals.push({
        id: `hosp-${el.type}-${el.id}`,
        name,
        kind: 'hospital',
        isVerifiedShelter: false,
        categoryLabel,
        verificationBadge: hasEmergency
          ? 'Mapped Emergency Medical Facility'
          : 'Mapped Medical Facility (OpenStreetMap)',
        address,
        lat,
        lng,
        distanceKm,
        phone: verifiedPhone,
        hasEmergencyTag: hasEmergency,
        priorityScore: priorityScore - distanceKm * 0.5,
      });
      continue;
    }

    // 2. Check if Verified Emergency Shelter / Official Evacuation Center
    const normalizedZoneKey = lowerName.replace(/[^a-z0-9]/g, '');
    if (seenZoneNames.has(normalizedZoneKey)) continue;
    seenZoneNames.add(normalizedZoneKey);

    const isOfficialShelter =
      tags.emergency === 'shelter' ||
      tags.emergency === 'assembly_point' ||
      tags.social_facility === 'shelter' ||
      tags.disaster === 'yes' ||
      tags.shelter_type === 'weather_shelter' ||
      lowerName.includes('cyclone shelter') ||
      lowerName.includes('flood shelter') ||
      lowerName.includes('disaster shelter') ||
      lowerName.includes('evacuation') ||
      lowerName.includes('relief centre') ||
      lowerName.includes('relief center');

    if (isOfficialShelter) {
      verifiedShelters.push({
        id: `shelter-${el.type}-${el.id}`,
        name,
        kind: 'safe-zone',
        isVerifiedShelter: true,
        categoryLabel: 'Designated Emergency Shelter / Assembly Point',
        verificationBadge: 'Verified Shelter / Assembly Tag in OpenStreetMap',
        address,
        lat,
        lng,
        distanceKm,
        phone: verifiedPhone,
        priorityScore: 50 - distanceKm * 0.5,
      });
      continue;
    }

    // 3. Otherwise, classify as Potential Public Assembly Location (Unverified)
    let assemblyCategory = 'Potential Public Assembly Location';
    let priorityScore = 15;

    if (tags.leisure === 'stadium' || lowerName.includes('stadium')) {
      assemblyCategory = 'Public Stadium (Potential Assembly Ground)';
      priorityScore = 30;
    } else if (
      tags.amenity === 'townhall' ||
      lowerName.includes('collector') ||
      lowerName.includes('deputy commissioner') ||
      lowerName.includes('municipal')
    ) {
      assemblyCategory = 'Civic / Administrative Complex (Potential Coordination Node)';
      priorityScore = 25;
    } else if (tags.amenity === 'community_centre' || lowerName.includes('community hall')) {
      assemblyCategory = 'Community Hall (Potential Relief Assembly)';
      priorityScore = 20;
    } else if (tags.leisure === 'park' || tags.leisure === 'pitch' || lowerName.includes('ground')) {
      assemblyCategory = 'Open Public Ground (Potential Assembly Area)';
      priorityScore = 22;
    }

    potentialAssemblyZones.push({
      id: `assembly-${el.type}-${el.id}`,
      name,
      kind: 'safe-zone',
      isVerifiedShelter: false,
      categoryLabel: assemblyCategory,
      verificationBadge: 'Unverified Potential Assembly Location',
      address,
      lat,
      lng,
      distanceKm,
      phone: verifiedPhone,
      priorityScore: priorityScore - distanceKm * 0.5,
    });
  }

  verifiedShelters.sort((a, b) => b.priorityScore - a.priorityScore);
  potentialAssemblyZones.sort((a, b) => b.priorityScore - a.priorityScore);
  hospitals.sort((a, b) => b.priorityScore - a.priorityScore);

  return {
    verifiedShelters: verifiedShelters.slice(0, maxPerCategory),
    potentialAssemblyZones: potentialAssemblyZones.slice(0, maxPerCategory),
    hospitals: hospitals.slice(0, maxPerCategory),
  };
}

/**
 * Filters combined facilities by user selection ('all', 'safe-zones', 'hospitals').
 */
export function filterDiscoveredFacilities(
  safeZones: DiscoveredFacility[],
  hospitals: DiscoveredFacility[],
  filter: FacilityFilterType
): DiscoveredFacility[] {
  if (filter === 'safe-zones') return safeZones;
  if (filter === 'hospitals') return hospitals;
  return [...safeZones, ...hospitals];
}

/**
 * Builds Google Maps directions URL for a destination coordinate.
 */
export function buildGoogleMapsDirectionsUrl(
  destLat: number,
  destLng: number,
  originLat?: number,
  originLng?: number
): string {
  const base = `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLng}`;
  if (typeof originLat === 'number' && typeof originLng === 'number') {
    return `${base}&origin=${originLat},${originLng}`;
  }
  return base;
}

export function validateMinimalFeedback(
  values: MinimalFeedbackValues
): MinimalFeedbackValidationResult {
  const errors: Partial<Record<keyof MinimalFeedbackValues, string>> = {};

  if (!values.awareOfServices.trim()) {
    errors.awareOfServices = 'Please select your awareness of local emergency services.';
  }

  if (!values.suggestions.trim() || values.suggestions.trim().length < 6) {
    errors.suggestions = 'Please share a brief suggestion for improvement (at least 6 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterDisasters(
  disasters: DisasterProfile[],
  category: 'All' | 'Natural' | 'Human-Made',
  searchQuery: string
): DisasterProfile[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return disasters.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const inName = item.name.toLowerCase().includes(normalizedQuery);
    const inExplanation = item.shortExplanation.toLowerCase().includes(normalizedQuery);
    const inRisks = item.possibleRisks.some((r) => r.toLowerCase().includes(normalizedQuery));
    const inPrecautions = item.essentialPrecautions.some((p) =>
      p.toLowerCase().includes(normalizedQuery)
    );

    return inName || inExplanation || inRisks || inPrecautions;
  });
}

export function filterAlertsBySeverity(
  alerts: DemoAlert[],
  severity: 'All' | 'Critical' | 'Warning' | 'Advisory'
): DemoAlert[] {
  if (severity === 'All') return alerts;
  return alerts.filter((alert) => alert.severity === severity);
}

export function filterEvacuationLocations(
  locations: EvacuationLocation[],
  typeFilter: 'All' | EvacuationLocation['type'],
  query: string
): EvacuationLocation[] {
  const normalized = query.trim().toLowerCase();
  return locations.filter((loc) => {
    const matchesType = typeFilter === 'All' || loc.type === typeFilter;
    if (!matchesType) return false;
    if (!normalized) return true;
    return (
      loc.name.toLowerCase().includes(normalized) ||
      loc.area.toLowerCase().includes(normalized) ||
      loc.type.toLowerCase().includes(normalized)
    );
  });
}

export function calculateChecklistProgress(
  items: PreparednessChecklistItem[],
  completedIds: string[]
): {
  total: number;
  completed: number;
  percentage: number;
} {
  const total = items.length;
  if (total === 0) {
    return { total: 0, completed: 0, percentage: 0 };
  }
  const completedSet = new Set(completedIds);
  const completed = items.filter((item) => completedSet.has(item.id)).length;
  const percentage = Math.round((completed / total) * 100);
  return { total, completed, percentage };
}
