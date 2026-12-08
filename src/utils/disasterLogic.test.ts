import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DISASTER_PROFILES,
  DEMONSTRATION_ALERTS,
  HASSAN_DEMO_LOCATIONS,
  INITIAL_CHECKLIST_ITEMS,
} from '../data/projectData';
import {
  filterDisasters,
  filterAlertsBySeverity,
  filterEvacuationLocations,
  calculateChecklistProgress,
  validateMinimalFeedback,
  calculateDistanceKm,
  computeBoundingBox,
  buildOverpassBboxQuery,
  convertPhotonFeaturesToOverpassElements,
  formatOsmAddress,
  parseOverpassFacilities,
  filterDiscoveredFacilities,
  buildGoogleMapsDirectionsUrl,
  RawOverpassElement,
} from './disasterLogic';

test('calculateDistanceKm computes Haversine distance accurately', () => {
  const distZero = calculateDistanceKm(13.0068, 76.0996, 13.0068, 76.0996);
  assert.equal(distZero, 0);

  // Distance between central Hassan and MCE campus (~2 km)
  const distMce = calculateDistanceKm(13.0068, 76.0996, 13.0238, 76.1023);
  assert.ok(distMce >= 1.5 && distMce <= 2.5);
});

test('computeBoundingBox and buildOverpassBboxQuery produce fast indexed bbox queries', () => {
  const bbox = computeBoundingBox(12.9716, 77.5946, 10);
  assert.ok(bbox.south < 12.9716 && bbox.north > 12.9716);
  assert.ok(bbox.west < 77.5946 && bbox.east > 77.5946);

  const query = buildOverpassBboxQuery(12.9716, 77.5946, 10);
  assert.ok(query.includes(`[bbox:${bbox.south},${bbox.west},${bbox.north},${bbox.east}]`));
  assert.ok(query.includes('nw["amenity"="hospital"]["name"]'));
});

test('convertPhotonFeaturesToOverpassElements filters by radius and country and parses OSM tags', () => {
  const converted = convertPhotonFeaturesToOverpassElements(
    [
      {
        geometry: { coordinates: [76.655, 12.305] },
        properties: {
          osm_id: 901,
          osm_type: 'N',
          osm_key: 'amenity',
          osm_value: 'hospital',
          name: 'K R Government Hospital',
          street: 'Sayyaji Rao Road',
          city: 'Mysuru',
          state: 'Karnataka',
          countrycode: 'IN',
        },
      },
      {
        // Far away coordinate (> 25km from Mysuru) should be filtered out
        geometry: { coordinates: [77.5946, 12.9716] },
        properties: {
          osm_id: 902,
          name: 'Distant Facility',
          countrycode: 'IN',
        },
      },
    ],
    12.2958,
    76.6394,
    25,
    'hospital'
  );

  assert.equal(converted.length, 1);
  assert.equal(converted[0].tags?.name, 'K R Government Hospital');
  assert.equal(converted[0].tags?.amenity, 'hospital');
});

test('formatOsmAddress extracts OSM address fields cleanly without inventing data', () => {
  const fullAddr = formatOsmAddress(
    {
      'addr:street': 'RC Road',
      'addr:city': 'Hassan',
      'addr:state': 'Karnataka',
      'addr:postcode': '573201',
    },
    'Hassan, Karnataka'
  );
  assert.equal(fullAddr, 'RC Road, Hassan, Karnataka, 573201');

  const fallbackAddr = formatOsmAddress({}, 'Mysuru, Karnataka');
  assert.equal(fallbackAddr, 'Mysuru, Karnataka');
});

test('parseOverpassFacilities separates verified shelters, unverified assembly grounds, and hospitals', () => {
  const sampleElements: RawOverpassElement[] = [
    {
      type: 'node',
      id: 101,
      lat: 13.0052,
      lon: 76.101,
      tags: {
        name: 'Hassan Institute of Medical Sciences (HIMS) District Hospital',
        amenity: 'hospital',
        emergency: 'yes',
        'addr:street': 'RC Road',
        'addr:city': 'Hassan',
        phone: '+91-8172-268230',
      },
    },
    {
      type: 'way',
      id: 202,
      center: { lat: 13.0148, lon: 76.1012 },
      tags: {
        name: 'Hassan District Stadium',
        leisure: 'stadium',
        'addr:street': 'Salagame Road',
      },
    },
    {
      type: 'node',
      id: 303,
      lat: 13.009,
      lon: 76.095,
      tags: {
        name: 'NDRF Designated Cyclone & Flood Shelter',
        emergency: 'shelter',
      },
    },
  ];

  const parsed = parseOverpassFacilities(
    sampleElements,
    13.0068,
    76.0996,
    'Hassan, Karnataka',
    3
  );

  // Never presents a hospital as an evacuation shelter
  assert.equal(parsed.hospitals.length, 1);
  assert.equal(parsed.hospitals[0].kind, 'hospital');
  assert.equal(parsed.hospitals[0].categoryLabel, 'Medical College & Teaching Hospital');
  assert.equal(parsed.hospitals[0].phone, '+91-8172-268230');

  // Verified shelter is separated from unverified stadium
  assert.equal(parsed.verifiedShelters.length, 1);
  assert.equal(parsed.verifiedShelters[0].isVerifiedShelter, true);

  assert.equal(parsed.potentialAssemblyZones.length, 1);
  assert.equal(parsed.potentialAssemblyZones[0].isVerifiedShelter, false);
  assert.equal(
    parsed.potentialAssemblyZones[0].verificationBadge,
    'Unverified Potential Assembly Location'
  );

  // Filter options test
  const all = filterDiscoveredFacilities(
    parsed.potentialAssemblyZones,
    parsed.hospitals,
    'all'
  );
  assert.equal(all.length, 2);

  const onlyHospitals = filterDiscoveredFacilities(
    parsed.potentialAssemblyZones,
    parsed.hospitals,
    'hospitals'
  );
  assert.equal(onlyHospitals.length, 1);
  assert.equal(onlyHospitals[0].kind, 'hospital');
});

test('buildGoogleMapsDirectionsUrl generates valid directions links', () => {
  const url = buildGoogleMapsDirectionsUrl(13.0052, 76.101, 13.0068, 76.0996);
  assert.equal(
    url,
    'https://www.google.com/maps/dir/?api=1&destination=13.0052,76.101&origin=13.0068,76.0996'
  );
});

test('validateMinimalFeedback and existing filters continue to pass', () => {
  assert.equal(filterDisasters(DISASTER_PROFILES, 'All', '').length, 8);
  assert.equal(filterAlertsBySeverity(DEMONSTRATION_ALERTS, 'Critical').length, 1);
  assert.equal(filterEvacuationLocations(HASSAN_DEMO_LOCATIONS, 'Safe Shelter', '').length, 2);
  assert.equal(
    calculateChecklistProgress(INITIAL_CHECKLIST_ITEMS, ['before-1', 'before-2', 'during-1'])
      .percentage,
    20
  );
  assert.equal(
    validateMinimalFeedback({
      name: '',
      awareOfServices: 'Yes',
      suggestions: 'Better local flood warnings.',
    }).isValid,
    true
  );
});
