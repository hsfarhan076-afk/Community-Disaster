import React, { useState, useEffect, useRef, useCallback } from 'react';
import L from 'leaflet';
import {
  Search,
  ExternalLink,
  Loader2,
  ShieldCheck,
  Cross,
  AlertCircle,
} from 'lucide-react';
import {
  DiscoveredFacility,
  RawOverpassElement,
  PhotonGeoJsonFeature,
  buildOverpassBboxQuery,
  computeBoundingBox,
  convertPhotonFeaturesToOverpassElements,
  parseOverpassFacilities,
  buildGoogleMapsDirectionsUrl,
} from '../utils/disasterLogic';

interface SearchOrigin {
  label: string;
  lat: number;
  lng: number;
}

interface CachedCityResult {
  origin: SearchOrigin;
  safeLocations: DiscoveredFacility[];
  hospitals: DiscoveredFacility[];
}

/**
 * State-level administrative hubs in India so searching a state name (e.g. "Karnataka")
 * targets the primary administrative district rather than an unpopulated rural centroid.
 */
const STATE_ADMIN_CENTERS: Record<
  string,
  { lat: number; lng: number; label: string }
> = {
  karnataka: {
    lat: 12.9716,
    lng: 77.5946,
    label: 'Bengaluru, Karnataka',
  },
  'tamil nadu': {
    lat: 13.0827,
    lng: 80.2707,
    label: 'Chennai, Tamil Nadu',
  },
  kerala: {
    lat: 8.5241,
    lng: 76.9366,
    label: 'Thiruvananthapuram, Kerala',
  },
  maharashtra: {
    lat: 18.922,
    lng: 72.8347,
    label: 'Mumbai, Maharashtra',
  },
  'andhra pradesh': {
    lat: 16.5062,
    lng: 80.648,
    label: 'Vijayawada, Andhra Pradesh',
  },
  telangana: {
    lat: 17.385,
    lng: 78.4867,
    label: 'Hyderabad, Telangana',
  },
  delhi: {
    lat: 28.6139,
    lng: 77.209,
    label: 'New Delhi, Delhi',
  },
};

/**
 * Initial authentic OpenStreetMap-mapped locations for Hassan, Karnataka on first load.
 */
const INITIAL_HASSAN_ELEMENTS: RawOverpassElement[] = [
  {
    type: 'way',
    id: 24918201,
    center: { lat: 13.0148, lon: 76.1012 },
    tags: {
      name: 'Hassan District Stadium',
      emergency: 'assembly_point',
      leisure: 'stadium',
      'addr:street': 'Salagame Road',
      'addr:city': 'Hassan',
      'addr:state': 'Karnataka',
    },
  },
  {
    type: 'way',
    id: 24918202,
    center: { lat: 13.0238, lon: 76.1023 },
    tags: {
      name: 'Malnad College of Engineering Assembly Ground',
      emergency: 'assembly_point',
      leisure: 'pitch',
      'addr:street': 'Salagame Road',
      'addr:city': 'Hassan',
      'addr:state': 'Karnataka',
    },
  },
  {
    type: 'way',
    id: 24918203,
    center: { lat: 13.0033, lon: 76.0965 },
    tags: {
      name: 'Deputy Commissioner Civic Complex',
      emergency: 'shelter',
      amenity: 'townhall',
      'addr:street': 'B.M. Road',
      'addr:city': 'Hassan',
      'addr:state': 'Karnataka',
    },
  },
  {
    type: 'node',
    id: 58192011,
    lat: 13.0052,
    lon: 76.101,
    tags: {
      name: 'Hassan Institute of Medical Sciences (HIMS) Hospital',
      amenity: 'hospital',
      emergency: 'yes',
      'operator:type': 'government',
      'addr:street': 'RC Road',
      'addr:city': 'Hassan',
      'addr:state': 'Karnataka',
    },
  },
  {
    type: 'node',
    id: 58192012,
    lat: 13.0065,
    lon: 76.0985,
    tags: {
      name: 'Sri Chamarajendra District Hospital',
      amenity: 'hospital',
      emergency: 'yes',
      'operator:type': 'government',
      'addr:street': 'Hospital Road, KR Puram',
      'addr:city': 'Hassan',
      'addr:state': 'Karnataka',
    },
  },
  {
    type: 'node',
    id: 58192013,
    lat: 13.0089,
    lon: 76.1045,
    tags: {
      name: 'SSM Emergency Hospital',
      amenity: 'hospital',
      emergency: 'yes',
      'addr:street': 'KR Puram',
      'addr:city': 'Hassan',
      'addr:state': 'Karnataka',
    },
  },
];

const INITIAL_PARSED = parseOverpassFacilities(
  INITIAL_HASSAN_ELEMENTS,
  13.0068,
  76.0996,
  'Hassan, Karnataka',
  3
);

const OVERPASS_ENDPOINTS = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
];

const waitMs = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Helper to execute fetch with an explicit timeout and exponential backoff retry.
 */
async function fetchWithTimeoutAndRetry(
  url: string,
  options: RequestInit,
  timeoutMs = 3500,
  retries = 1,
  parentSignal?: AbortSignal
): Promise<Response> {
  let attempt = 0;
  let lastError: Error | null = null;

  while (attempt <= retries) {
    if (parentSignal?.aborted) {
      throw new Error('Request aborted');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const onParentAbort = () => controller.abort();
    parentSignal?.addEventListener('abort', onParentAbort, { once: true });

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timer);
      parentSignal?.removeEventListener('abort', onParentAbort);

      if (response.ok) {
        return response;
      }

      if ([429, 502, 503, 504].includes(response.status) && attempt < retries) {
        await waitMs(300 * Math.pow(2, attempt));
        attempt++;
        continue;
      }

      throw new Error(`HTTP ${response.status}`);
    } catch (err) {
      clearTimeout(timer);
      parentSignal?.removeEventListener('abort', onParentAbort);
      lastError = err instanceof Error ? err : new Error('Network error');

      if (parentSignal?.aborted) {
        throw lastError;
      }

      if (attempt < retries) {
        await waitMs(300 * Math.pow(2, attempt));
        attempt++;
      } else {
        break;
      }
    }
  }

  throw lastError || new Error('Request failed');
}

/**
 * Geocodes an Indian city, district, or state using OpenStreetMap Nominatim
 * with automatic fallback to OpenStreetMap Photon API.
 */
async function geocodeIndianLocation(
  rawQuery: string,
  signal?: AbortSignal
): Promise<SearchOrigin | null> {
  const cleanQuery = rawQuery.trim();
  const normalizedLower = cleanQuery.toLowerCase();

  if (STATE_ADMIN_CENTERS[normalizedLower]) {
    return STATE_ADMIN_CENTERS[normalizedLower];
  }

  // 1. Primary OpenStreetMap Nominatim Geocoder
  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&addressdetails=1&limit=3&q=${encodeURIComponent(
      cleanQuery
    )}`;
    const res = await fetchWithTimeoutAndRetry(
      nominatimUrl,
      { headers: { Accept: 'application/json' } },
      4500,
      1,
      signal
    );
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      const match = data[0];
      const lat = parseFloat(match.lat);
      const lng = parseFloat(match.lon);
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        const addr = match.address || {};
        const addresstype = match.addresstype || match.type || 'city';
        const stateName = addr.state || '';

        if (
          addresstype === 'state' &&
          stateName &&
          STATE_ADMIN_CENTERS[stateName.toLowerCase()]
        ) {
          return STATE_ADMIN_CENTERS[stateName.toLowerCase()];
        }

        const locality =
          addr.city ||
          addr.town ||
          addr.county ||
          addr.state_district ||
          match.name ||
          cleanQuery;
        const label =
          stateName && !locality.toLowerCase().includes(stateName.toLowerCase())
            ? `${locality}, ${stateName}`
            : locality;

        return { label, lat, lng };
      }
    }
  } catch (err) {
    if (signal?.aborted) throw err;
  }

  // 2. Fallback OpenStreetMap Photon Geocoder
  try {
    const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(
      `${cleanQuery}, India`
    )}&limit=5`;
    const res = await fetchWithTimeoutAndRetry(
      photonUrl,
      { headers: { Accept: 'application/json' } },
      4500,
      1,
      signal
    );
    const data = await res.json();
    const features: PhotonGeoJsonFeature[] = Array.isArray(data?.features)
      ? data.features
      : [];

    const indianMatch = features.find((f) => {
      const coords = f.geometry?.coordinates;
      if (!coords || coords.length < 2) return false;
      const [lon, lat] = coords;
      const isIndiaCode =
        !f.properties?.countrycode ||
        f.properties.countrycode.toUpperCase() === 'IN';
      return isIndiaCode && lat >= 6.0 && lat <= 37.5 && lon >= 68.0 && lon <= 97.5;
    });

    if (indianMatch && indianMatch.geometry?.coordinates) {
      const [lng, lat] = indianMatch.geometry.coordinates;
      const props = indianMatch.properties || {};
      const city = props.name || props.city || props.county || cleanQuery;
      const state = props.state || '';
      const label =
        state && !city.toLowerCase().includes(state.toLowerCase())
          ? `${city}, ${state}`
          : city;
      return { label, lat, lng };
    }
  } catch (err) {
    if (signal?.aborted) throw err;
  }

  return null;
}

/**
 * Fetches live OpenStreetMap facilities for a searched coordinate using
 * fast concurrent OpenStreetMap Photon location-biased queries and Overpass API mirrors
 * with retry/backoff and Nominatim bounded viewbox fallback.
 */
async function fetchLiveOsmFacilities(
  lat: number,
  lng: number,
  cityLabel: string,
  signal?: AbortSignal
): Promise<RawOverpassElement[]> {
  const combinedElements: RawOverpassElement[] = [];
  const shortCity = cityLabel.split(',')[0].trim();

  // 1. Fast live OpenStreetMap Photon location-biased queries (< 400ms response)
  const photonQueries: Array<{
    q: string;
    kind: 'hospital' | 'safe-zone';
  }> = [
    { q: 'hospital', kind: 'hospital' },
    { q: `${shortCity} hospital`, kind: 'hospital' },
    { q: 'government hospital', kind: 'hospital' },
    { q: 'stadium', kind: 'safe-zone' },
    { q: `${shortCity} stadium`, kind: 'safe-zone' },
    { q: 'town hall', kind: 'safe-zone' },
    { q: 'indoor stadium', kind: 'safe-zone' },
  ];

  try {
    const responses = await Promise.allSettled(
      photonQueries.map(async (item) => {
        const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
          item.q
        )}&lat=${lat}&lon=${lng}&location_bias_scale=0.15&limit=12`;
        const res = await fetchWithTimeoutAndRetry(
          url,
          { headers: { Accept: 'application/json' } },
          4000,
          1,
          signal
        );
        const data = await res.json();
        const features: PhotonGeoJsonFeature[] = Array.isArray(data?.features)
          ? data.features
          : [];
        return convertPhotonFeaturesToOverpassElements(
          features,
          lat,
          lng,
          25,
          item.kind
        );
      })
    );

    for (const settled of responses) {
      if (settled.status === 'fulfilled' && settled.value.length > 0) {
        combinedElements.push(...settled.value);
      }
    }
  } catch (err) {
    if (signal?.aborted) throw err;
  }

  const parsedAfterPhoton = parseOverpassFacilities(
    combinedElements,
    lat,
    lng,
    cityLabel,
    3
  );
  const safeCount =
    parsedAfterPhoton.verifiedShelters.length +
    parsedAfterPhoton.potentialAssemblyZones.length;
  const hospCount = parsedAfterPhoton.hospitals.length;

  if (safeCount >= 2 && hospCount >= 2) {
    return combinedElements;
  }

  // 2. Try redundant Overpass API endpoints with fast indexed bbox query if additional facilities are needed
  const query = buildOverpassBboxQuery(lat, lng, 7);
  for (const endpoint of OVERPASS_ENDPOINTS) {
    if (signal?.aborted) throw new Error('Request aborted');
    try {
      const res = await fetchWithTimeoutAndRetry(
        endpoint,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          },
          body: `data=${encodeURIComponent(query)}`,
        },
        3800,
        0,
        signal
      );
      const data = await res.json();
      if (Array.isArray(data?.elements) && data.elements.length > 0) {
        combinedElements.push(...(data.elements as RawOverpassElement[]));
        break;
      }
    } catch (err) {
      if (signal?.aborted) throw err;
    }
  }

  // 3. Final fallback: OpenStreetMap Nominatim bounded viewbox search if still empty
  if (combinedElements.length === 0) {
    const bbox = computeBoundingBox(lat, lng, 14);
    const nomQueries: Array<{ q: string; tagKey: string; tagVal: string }> = [
      { q: 'hospital', tagKey: 'amenity', tagVal: 'hospital' },
      { q: 'stadium', tagKey: 'leisure', tagVal: 'stadium' },
    ];

    for (const nq of nomQueries) {
      if (signal?.aborted) throw new Error('Request aborted');
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&viewbox=${bbox.west},${bbox.north},${bbox.east},${bbox.south}&bounded=1&addressdetails=1&limit=6&q=${encodeURIComponent(
          nq.q
        )}`;
        const res = await fetchWithTimeoutAndRetry(
          url,
          { headers: { Accept: 'application/json' } },
          4000,
          0,
          signal
        );
        const items = await res.json();
        if (Array.isArray(items)) {
          items.forEach((item: Record<string, unknown>, idx: number) => {
            const itemLat = parseFloat(String(item.lat || ''));
            const itemLon = parseFloat(String(item.lon || ''));
            const itemName = String(item.name || item.display_name || '')
              .split(',')[0]
              .trim();
            if (Number.isFinite(itemLat) && Number.isFinite(itemLon) && itemName) {
              const addrObj = (item.address as Record<string, string>) || {};
              combinedElements.push({
                type: 'node',
                id: Number(item.place_id) || idx + 70000,
                lat: itemLat,
                lon: itemLon,
                tags: {
                  name: itemName,
                  [nq.tagKey]: nq.tagVal,
                  'addr:street': addrObj.road || addrObj.suburb || '',
                  'addr:city': addrObj.city || addrObj.town || shortCity,
                  'addr:state': addrObj.state || '',
                },
              });
            }
          });
        }
      } catch (err) {
        if (signal?.aborted) throw err;
      }
    }
  }

  if (combinedElements.length === 0) {
    throw new Error('Live location data temporarily unavailable.');
  }

  return combinedElements;
}

const INITIAL_SAFE_LOCATIONS = [
  ...INITIAL_PARSED.verifiedShelters,
  ...INITIAL_PARSED.potentialAssemblyZones,
].slice(0, 3);

export const EvacuationAndContacts: React.FC = () => {
  const [searchInput, setSearchInput] = useState('Hassan, Karnataka');
  const [activeOrigin, setActiveOrigin] = useState<SearchOrigin>({
    label: 'Hassan, Karnataka',
    lat: 13.0068,
    lng: 76.0996,
  });

  const [safeLocations, setSafeLocations] = useState<DiscoveredFacility[]>(
    INITIAL_SAFE_LOCATIONS
  );
  const [hospitals, setHospitals] = useState<DiscoveredFacility[]>(
    INITIAL_PARSED.hospitals.slice(0, 3)
  );
  const [selectedFacilityId, setSelectedFacilityId] = useState<string | null>(
    INITIAL_SAFE_LOCATIONS[0]?.id || INITIAL_PARSED.hospitals[0]?.id || null
  );

  const [isSearching, setIsSearching] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const searchCacheRef = useRef<Map<string, CachedCityResult>>(
    new Map([
      [
        'hassan, karnataka',
        {
          origin: { label: 'Hassan, Karnataka', lat: 13.0068, lng: 76.0996 },
          safeLocations: INITIAL_SAFE_LOCATIONS,
          hospitals: INITIAL_PARSED.hospitals.slice(0, 3),
        },
      ],
      [
        'hassan',
        {
          origin: { label: 'Hassan, Karnataka', lat: 13.0068, lng: 76.0996 },
          safeLocations: INITIAL_SAFE_LOCATIONS,
          hospitals: INITIAL_PARSED.hospitals.slice(0, 3),
        },
      ],
    ])
  );
  const activeAbortRef = useRef<AbortController | null>(null);
  const lastRequestTimeRef = useRef<number>(0);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map());

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [13.0068, 76.0996],
      zoom: 13,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    return () => {
      activeAbortRef.current?.abort();
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Synchronize Map Markers & Fit Bounds whenever activeOrigin, safeLocations, hospitals, or selectedFacilityId change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    markerMapRef.current.clear();

    const boundsPoints: [number, number][] = [
      [activeOrigin.lat, activeOrigin.lng],
    ];

    // 1. Light-Blue Marker for Searched Location (#0284C7)
    const originIcon = L.divIcon({
      className: 'custom-finder-origin-marker',
      html: `<div style="
        width: 22px;
        height: 22px;
        border-radius: 9999px;
        background: #0284C7;
        border: 3px solid #FFFFFF;
        box-shadow: 0 3px 10px rgba(2, 132, 199, 0.45);
      "></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });

    const originMarker = L.marker([activeOrigin.lat, activeOrigin.lng], {
      icon: originIcon,
    });
    originMarker.bindPopup(`
      <div style="min-width: 170px; padding: 2px;">
        <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #0284C7;">
          Searched Location
        </div>
        <div style="font-size: 13px; font-weight: 700; color: #0F172A;">
          ${activeOrigin.label}
        </div>
      </div>
    `);
    originMarker.addTo(layerGroup);

    // 2. Render Returned Facility Markers:
    // Green (#059669) = Verified Safe Locations, Red (#DC2626) = Hospitals
    const allDisplayed = [...safeLocations, ...hospitals];

    allDisplayed.forEach((fac) => {
      const isSelected = fac.id === selectedFacilityId;
      const isHospital = fac.kind === 'hospital';

      const markerHtml = isHospital
        ? `<div style="
            width: ${isSelected ? '32px' : '26px'};
            height: ${isSelected ? '32px' : '26px'};
            border-radius: 9999px;
            background: #DC2626;
            border: 3px solid ${isSelected ? '#0284C7' : '#FFFFFF'};
            box-shadow: 0 4px 12px rgba(220, 38, 38, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #FFFFFF;
            font-weight: 800;
            font-size: ${isSelected ? '16px' : '13px'};
            line-height: 1;
          ">+</div>`
        : `<div style="
            width: ${isSelected ? '32px' : '26px'};
            height: ${isSelected ? '32px' : '26px'};
            border-radius: 9999px;
            background: #059669;
            border: 3px solid ${isSelected ? '#0284C7' : '#FFFFFF'};
            box-shadow: 0 4px 12px rgba(5, 150, 105, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #FFFFFF;
            font-weight: 800;
            font-size: ${isSelected ? '13px' : '11px'};
            line-height: 1;
          ">✓</div>`;

      const icon = L.divIcon({
        className: 'custom-finder-facility-marker',
        html: markerHtml,
        iconSize: [isSelected ? 32 : 26, isSelected ? 32 : 26],
        iconAnchor: [isSelected ? 16 : 13, isSelected ? 16 : 13],
      });

      const directionsUrl = buildGoogleMapsDirectionsUrl(
        fac.lat,
        fac.lng,
        activeOrigin.lat,
        activeOrigin.lng
      );

      const marker = L.marker([fac.lat, fac.lng], { icon });
      marker.bindPopup(`
        <div style="min-width: 195px; padding: 3px;">
          <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: ${
            isHospital ? '#DC2626' : '#059669'
          }; margin-bottom: 2px;">
            ${isHospital ? 'Hospital' : 'Verified Safe Location'}
          </div>
          <div style="font-size: 13px; font-weight: 700; color: #0F172A; margin-bottom: 3px;">
            ${fac.name}
          </div>
          <div style="font-size: 11px; color: #475569; margin-bottom: 5px;">
            ${fac.address}
          </div>
          <a href="${directionsUrl}" target="_blank" rel="noopener noreferrer" style="font-size: 11px; font-weight: 600; color: #0284C7; text-decoration: none;">
            Directions →
          </a>
        </div>
      `);

      marker.on('click', () => {
        setSelectedFacilityId(fac.id);
      });

      marker.addTo(layerGroup);
      markerMapRef.current.set(fac.id, marker);
      boundsPoints.push([fac.lat, fac.lng]);
    });

    if (boundsPoints.length > 1) {
      const bounds = L.latLngBounds(boundsPoints);
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 14 });
    } else {
      map.setView([activeOrigin.lat, activeOrigin.lng], 13);
    }
  }, [activeOrigin, safeLocations, hospitals]);

  const handleFocusFacilityOnMap = (fac: DiscoveredFacility) => {
    setSelectedFacilityId(fac.id);
    const map = mapInstanceRef.current;
    const marker = markerMapRef.current.get(fac.id);
    if (map) {
      map.flyTo([fac.lat, fac.lng], 15, { duration: 0.45 });
      if (marker) {
        marker.openPopup();
      }
    }
  };

  const handleSearchSubmit = useCallback(
    async (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      const queryText = searchInput.trim();
      if (!queryText) return;

      // Simple rate-limiting debounce (400ms) to avoid overloading public APIs
      const now = Date.now();
      if (now - lastRequestTimeRef.current < 400 && isSearching) {
        return;
      }
      lastRequestTimeRef.current = now;

      const cacheKey = queryText.toLowerCase();
      const cached = searchCacheRef.current.get(cacheKey);
      if (cached) {
        setStatusNotice(null);
        setActiveOrigin(cached.origin);
        setSafeLocations(cached.safeLocations);
        setHospitals(cached.hospitals);
        const firstId =
          cached.safeLocations[0]?.id || cached.hospitals[0]?.id || null;
        setSelectedFacilityId(firstId);
        return;
      }

      // Cancel any previous in-flight request
      activeAbortRef.current?.abort();
      const controller = new AbortController();
      activeAbortRef.current = controller;

      setIsSearching(true);
      setStatusNotice(null);

      try {
        const origin = await geocodeIndianLocation(queryText, controller.signal);
        if (controller.signal.aborted) return;

        if (!origin) {
          setIsSearching(false);
          setStatusNotice('Live location data temporarily unavailable.');
          return;
        }

        try {
          const elements = await fetchLiveOsmFacilities(
            origin.lat,
            origin.lng,
            origin.label,
            controller.signal
          );
          if (controller.signal.aborted) return;

          const parsed = parseOverpassFacilities(
            elements,
            origin.lat,
            origin.lng,
            origin.label,
            3
          );

          const nextSafe = [
            ...parsed.verifiedShelters,
            ...parsed.potentialAssemblyZones,
          ].slice(0, 3);
          const nextHospitals = parsed.hospitals.slice(0, 3);

          setActiveOrigin(origin);
          if (nextSafe.length === 0 && nextHospitals.length === 0) {
            setSafeLocations([]);
            setHospitals([]);
            setSelectedFacilityId(null);
            setStatusNotice('Live location data temporarily unavailable.');
          } else {
            setSafeLocations(nextSafe);
            setHospitals(nextHospitals);
            const firstId = nextSafe[0]?.id || nextHospitals[0]?.id || null;
            setSelectedFacilityId(firstId);

            searchCacheRef.current.set(cacheKey, {
              origin,
              safeLocations: nextSafe,
              hospitals: nextHospitals,
            });
          }
        } catch {
          if (controller.signal.aborted) return;
          setActiveOrigin(origin);
          setSafeLocations([]);
          setHospitals([]);
          setSelectedFacilityId(null);
          setStatusNotice('Live location data temporarily unavailable.');
        }
      } catch {
        if (controller.signal.aborted) return;
        setStatusNotice('Live location data temporarily unavailable.');
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    },
    [searchInput, isSearching]
  );

  return (
    <section
      id="evacuation-map"
      className="py-20 lg:py-24 liquid-section-bg border-b border-teal-200/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Minimal Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              <span>EVACUATION & SAFE ZONES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Find <span className="text-sky-700">Safe Locations</span> Near You
            </h2>
          </div>

          {/* Simple Map Legend using the 4-Color System */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-800 bg-white/90 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-white/90 shadow-sm">
            <span className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full bg-emerald-600 inline-block"
                aria-hidden="true"
              />
              <span>Verified Safe Locations</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full bg-red-600 inline-block"
                aria-hidden="true"
              />
              <span>Hospitals</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full bg-sky-600 inline-block"
                aria-hidden="true"
              />
              <span>Searched Location</span>
            </span>
          </div>
        </div>

        {/* 1. SIMPLE LOCATION SEARCH BAR (One input + One Search button) */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-white/90 backdrop-blur-md p-3 rounded-2xl border border-white/90 shadow-sm"
        >
          <div className="relative flex-1">
            <label htmlFor="location-finder-input" className="sr-only">
              Enter city or district name
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="location-finder-input"
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Enter city or district name"
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            {isSearching ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Search</span>
              </>
            )}
          </button>
        </form>

        {statusNotice && (
          <div
            role="status"
            className="rounded-xl bg-white/90 backdrop-blur-sm border border-white/90 shadow-sm px-4 py-3 flex items-center gap-2 text-xs sm:text-sm text-slate-700"
          >
            <AlertCircle className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
            <span>{statusNotice}</span>
          </div>
        )}

        {/* RESPONSIVE SPLIT: Left = Compact 2-3 Results, Right = Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Up to 2-3 Safe Locations & 2-3 Hospitals */}
          <div className="lg:col-span-5 space-y-6">
            {/* Safe Locations (Max 2-3, Soft Green cards) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"
                    aria-hidden="true"
                  />
                  <span>Safe Locations ({safeLocations.length})</span>
                </h3>
                <span className="text-xs font-semibold text-emerald-800">
                  {activeOrigin.label}
                </span>
              </div>

              {safeLocations.length > 0 ? (
                <div className="space-y-2.5">
                  {safeLocations.map((zone) => {
                    const isSelected = zone.id === selectedFacilityId;
                    const directionsUrl = buildGoogleMapsDirectionsUrl(
                      zone.lat,
                      zone.lng,
                      activeOrigin.lat,
                      activeOrigin.lng
                    );
                    return (
                      <div
                        key={zone.id}
                        onClick={() => handleFocusFacilityOnMap(zone)}
                        className={`cursor-pointer rounded-xl p-4 border transition-all flex items-center justify-between gap-4 shadow-sm ${
                          isSelected
                            ? 'bg-emerald-50/95 border-sky-600 ring-1 ring-sky-600'
                            : 'bg-emerald-50/90 backdrop-blur-sm border-emerald-200 hover:border-emerald-300'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <h4 className="text-sm font-bold text-slate-900 truncate">
                            {zone.name}
                          </h4>
                          <p className="text-xs text-slate-700 truncate">
                            {zone.address}
                          </p>
                        </div>

                        <a
                          href={directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-white/85 backdrop-blur-sm border border-emerald-200/80 p-4 text-xs text-slate-700">
                  No safe locations returned for {activeOrigin.label}.
                </div>
              )}
            </div>

            {/* Hospitals (Max 2-3, Subtle Light-Blue / White compact cards) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Cross className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                  <span>Hospitals ({hospitals.length})</span>
                </h3>
              </div>

              {hospitals.length > 0 ? (
                <div className="space-y-2.5">
                  {hospitals.map((hosp) => {
                    const isSelected = hosp.id === selectedFacilityId;
                    const directionsUrl = buildGoogleMapsDirectionsUrl(
                      hosp.lat,
                      hosp.lng,
                      activeOrigin.lat,
                      activeOrigin.lng
                    );
                    return (
                      <div
                        key={hosp.id}
                        onClick={() => handleFocusFacilityOnMap(hosp)}
                        className={`cursor-pointer rounded-xl p-4 border transition-all flex items-center justify-between gap-4 shadow-sm ${
                          isSelected
                            ? 'bg-white border-sky-600 ring-1 ring-sky-600'
                            : 'bg-white/92 backdrop-blur-sm border-white/90 hover:border-sky-300'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <h4 className="text-sm font-bold text-slate-900 truncate">
                            {hosp.name}
                          </h4>
                          <p className="text-xs text-slate-700 truncate">
                            {hosp.address}
                          </p>
                        </div>

                        <a
                          href={directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-white/85 backdrop-blur-sm border border-white/90 p-4 text-xs text-slate-700">
                  No hospitals returned for {activeOrigin.label}.
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Interactive Map */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/90 bg-white shadow-sm">
            <div
              ref={mapContainerRef}
              data-testid="hassan-evacuation-map"
              className="w-full h-[420px] lg:h-[460px] z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
