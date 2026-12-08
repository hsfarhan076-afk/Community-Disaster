export interface TeamMember {
  name: string;
  usn: string;
  department: string;
  initials: string;
  roleFocus: string;
  accentGradient: string;
}

export interface ProblemItem {
  id: number;
  title: string;
  description: string;
  iconName: 'clock' | 'database' | 'compass' | 'radio' | 'book';
  impactNote: string;
}

export interface ObjectiveItem {
  id: number;
  number: string;
  title: string;
  detail: string;
  domain: string;
}

export interface DisasterProfile {
  id: string;
  name: string;
  category: 'Natural' | 'Human-Made';
  imageUrl?: string;
  visualIllustration?: 'drought' | 'industrial' | 'chemical';
  shortExplanation: string;
  possibleRisks: string[];
  essentialPrecautions: string[];
  guidance: {
    before: string[];
    during: string[];
    after: string[];
  };
}

export interface PreparednessChecklistItem {
  id: string;
  phase: 'BEFORE A DISASTER' | 'DURING A DISASTER' | 'AFTER A DISASTER';
  label: string;
  detail: string;
}

export interface DemoAlert {
  id: string;
  title: string;
  category: string;
  severity: 'Critical' | 'Warning' | 'Advisory';
  location: string;
  description: string;
  dateTime: string;
  recommendedActions: string[];
}

export interface EvacuationLocation {
  id: string;
  name: string;
  type: 'Safe Shelter' | 'Medical Facility' | 'Emergency Command' | 'Assembly Point';
  area: string;
  lat: number;
  lng: number;
  capacityDemo: string;
  elevationNote: string;
  routeDescription: string;
  routeCoordinates: [number, number][];
}

export interface EmergencyContactItem {
  id: string;
  category: 'Police' | 'Fire and Rescue' | 'Ambulance' | 'Disaster Management' | 'Local Administration';
  serviceName: string;
  contactNumber: string;
  secondaryInfo: string;
  isVerified: boolean;
  verificationLabel: string;
  coverageArea: string;
}

export const PROJECT_IDENTITY = {
  title: 'Community Disaster Preparedness and Emergency Information System',
  shortTitle: 'CDPEIS',
  institution: 'Malnad College of Engineering (MCE), Hassan, Karnataka',
  institutionShort: 'Malnad College of Engineering, Hassan',
  department: 'Department of Computer Science & Engineering',
  departmentShort: 'Computer Science & Engineering',
  program: 'Social Connect & Responsibility (SCR)',
  university: 'Visvesvaraya Technological University (VTU)',
  facultyMentor: {
    name: 'Prof. Nayana R',
    role: 'Faculty Mentor',
    department: 'Department of Computer Science & Engineering',
    institution: 'Malnad College of Engineering, Hassan',
  },
  teamMembers: [
    {
      name: 'Chinmaya Gowda M S',
      usn: '4MC25CS057',
      department: 'Computer Science & Engineering',
      initials: 'CG',
      roleFocus: 'System Architecture & Emergency Alert Framework',
      accentGradient: 'from-blue-600/30 to-sky-400/20',
    },
    {
      name: 'Samrudh Sai Krishna V S',
      usn: '4MC25CS257',
      department: 'Computer Science & Engineering',
      initials: 'SS',
      roleFocus: 'Disaster Information & Preparedness Modules',
      accentGradient: 'from-sky-500/30 to-indigo-500/20',
    },
    {
      name: 'Gowrav V',
      usn: '4MC25CS091',
      department: 'Computer Science & Engineering',
      initials: 'GV',
      roleFocus: 'Geospatial Evacuation Routing & Safe Shelter Mapping',
      accentGradient: 'from-indigo-500/30 to-purple-500/20',
    },
    {
      name: 'H D Nuthan Raj',
      usn: '4MC25CS094',
      department: 'Computer Science & Engineering',
      initials: 'NR',
      roleFocus: 'Community Interaction Survey & Response Coordination',
      accentGradient: 'from-blue-500/30 to-cyan-400/20',
    },
  ] satisfies TeamMember[],
};

export const GENERATED_IMAGES = {
  earthquake: '/src/assets/images/earthquake_response_1796734367330.jpg',
  flood: '/src/assets/images/flood_rescue_ops_1796734365571.jpg',
  cyclone: '/src/assets/images/cyclone_coastal_alert_1796734367908.jpg',
  landslide: '/src/assets/images/landslide_terrain_safety_1796734368440.jpg',
  wildfire: '/src/assets/images/wildfire_containment_1796734368599.jpg',
  commandCenter: '/src/assets/images/emergency_command_center_1796734367943.jpg',
  liquidBackground: '/src/assets/images/aqua_mint_liquid_bg_1796743919595.jpg',
};

export const NATURAL_DISASTERS_SUMMARY = [
  { name: 'Earthquakes', note: 'Sudden ground shaking from tectonic fault rupture requiring immediate structural cover.' },
  { name: 'Floods', note: 'Riverine overflow, urban drainage saturation, or dam releases submerging low-lying zones.' },
  { name: 'Cyclones', note: 'Intense rotating low-pressure systems bringing severe winds, torrential rain, and storm surge.' },
  { name: 'Landslides', note: 'Slope failure triggered by intense monsoon rainfall or seismic instability in hilly terrain.' },
  { name: 'Droughts', note: 'Prolonged rainfall deficit impacting drinking water reserves, agriculture, and rural livelihoods.' },
  { name: 'Wildfires', note: 'Uncontrolled forest or dry scrub fires driven by heatwaves, dry winds, and human activity.' },
];

export const HUMAN_MADE_DISASTERS_SUMMARY = [
  { name: 'Industrial accidents', note: 'Equipment rupture, boiler explosions, or fire hazards inside manufacturing or processing plants.' },
  { name: 'Structural failures', note: 'Collapse of bridges, aging buildings, retaining walls, or public infrastructure.' },
  { name: 'Chemical spills', note: 'Accidental release of hazardous, toxic, or corrosive substances into air, soil, or water.' },
  { name: 'Transportation accidents', note: 'Major highway collisions, rail derailments, or hazardous cargo transit incidents.' },
];

export const PREPAREDNESS_IMPORTANCE = [
  {
    title: 'Reducing casualties',
    description: 'Early alerts and clear protective protocols enable citizens to reach safety before hazards peak.',
  },
  {
    title: 'Minimizing property damage',
    description: 'Preventive checklists, utility shutoff awareness, and structural precautions limit secondary losses.',
  },
  {
    title: 'Enabling faster recovery',
    description: 'Organized community networks and pre-mapped resources accelerate post-disaster stabilization.',
  },
  {
    title: 'Improving communication and coordination',
    description: 'Centralized channels bridge the gap between local residents, volunteers, and emergency agencies.',
  },
];

export const PROBLEM_STATEMENT_CARDS: ProblemItem[] = [
  {
    id: 1,
    title: 'Delayed Emergency Communication',
    description: 'Emergency information may not reach affected communities quickly.',
    iconName: 'clock',
    impactNote: 'Critical minutes lost during rapid-onset events such as flash floods or industrial leaks.',
  },
  {
    id: 2,
    title: 'Lack of Centralized Information',
    description: 'Citizens may not have access to reliable, organized disaster information.',
    iconName: 'database',
    impactNote: 'Fragmented updates across unverified channels cause confusion during crisis periods.',
  },
  {
    id: 3,
    title: 'Limited Evacuation Awareness',
    description: 'People may not know nearby safe zones or evacuation routes.',
    iconName: 'compass',
    impactNote: 'Unfamiliarity with elevated assembly points leads to congestion on vulnerable roads.',
  },
  {
    id: 4,
    title: 'Poor Emergency Coordination',
    description: 'Communication between citizens and response teams may be limited.',
    iconName: 'radio',
    impactNote: 'First responders lack real-time community ground reports to prioritize urgent rescues.',
  },
  {
    id: 5,
    title: 'Insufficient Preparedness Training',
    description: 'Communities may lack sufficient disaster awareness and training.',
    iconName: 'book',
    impactNote: 'Households often lack emergency kits, family action plans, and phase-specific safety habits.',
  },
];

export const PROJECT_OBJECTIVES: ObjectiveItem[] = [
  {
    id: 1,
    number: '01',
    title: 'Develop an integrated emergency information system for rapid alert dissemination.',
    detail: 'Deliver structured, severity-graded warnings across accessible digital channels so communities receive clear actionable guidance when hazards emerge.',
    domain: 'Rapid Alert Dissemination',
  },
  {
    id: 2,
    number: '02',
    title: 'Enhance community awareness and disaster preparedness.',
    detail: 'Provide clear educational modules, hazard-specific safety protocols, and actionable before-during-after checklists tailored for households and institutions.',
    domain: 'Community Awareness',
  },
  {
    id: 3,
    number: '03',
    title: 'Establish effective communication channels between communities and emergency services.',
    detail: 'Connect citizens directly with verified emergency contact directories and structured two-way community reporting mechanisms.',
    domain: 'Two-Way Communication',
  },
  {
    id: 4,
    number: '04',
    title: 'Identify and map disaster-prone areas within communities.',
    detail: 'Visualize vulnerable zones, safe shelters, medical facilities, and primary evacuation corridors through interactive geospatial mapping.',
    domain: 'Geospatial Hazard Mapping',
  },
  {
    id: 5,
    number: '05',
    title: 'Facilitate coordinated emergency response and resource allocation.',
    detail: 'Support structured situational awareness so local authorities, volunteers, and citizens can align efforts during preparedness and recovery.',
    domain: 'Response Coordination',
  },
];

export const DISASTER_PROFILES: DisasterProfile[] = [
  {
    id: 'earthquake',
    name: 'Earthquake',
    category: 'Natural',
    imageUrl: GENERATED_IMAGES.earthquake,
    shortExplanation: 'Sudden seismic shaking caused by tectonic fault movement that can destabilize buildings, bridges, utilities, and road networks without prior warning.',
    possibleRisks: [
      'Structural collapse of unreinforced masonry, falling parapets, and shattered glass',
      'Ruptured gas lines, downed electrical transformers, and secondary fires',
      'Aftershocks causing further failure of weakened structures',
    ],
    essentialPrecautions: [
      'Practice Drop, Cover, and Hold On under a sturdy desk or against an interior load-bearing wall',
      'Anchor heavy bookshelves, water heaters, and overhead fixtures securely to wall studs',
      'Identify clear open assembly areas away from buildings, trees, and overhead power lines',
    ],
    guidance: {
      before: [
        'Secure heavy furniture, appliances, and LPG cylinders against tipping.',
        'Locate main electrical switches and gas shutoff valves in your home or campus building.',
        'Keep a grab-and-go kit with first aid, flashlight, whistle, and sturdy shoes accessible.',
      ],
      during: [
        'Drop to your hands and knees, take Cover under sturdy furniture, and Hold On until shaking stops.',
        'Stay away from windows, glass partitions, elevators, and exterior walls.',
        'If outdoors, move to an open space clear of buildings, streetlights, and utility wires.',
      ],
      after: [
        'Expect aftershocks; evacuate calmly via stairs once shaking stops and check for injuries.',
        'Inspect for gas smells or electrical sparks; shut off utilities if damage is suspected.',
        'Avoid entering cracked or tilting structures until inspected by structural engineers.',
      ],
    },
  },
  {
    id: 'flood',
    name: 'Flood',
    category: 'Natural',
    imageUrl: GENERATED_IMAGES.flood,
    shortExplanation: 'Inundation of land and urban corridors due to intense monsoon rainfall, river overflow, or drainage congestion affecting homes, roads, and water safety.',
    possibleRisks: [
      'Fast-moving floodwaters sweeping away pedestrians and vehicles in shallow depths',
      'Submerged electrical lines, open manholes, and waterborne contamination',
      'Isolation of low-lying neighborhoods and loss of critical supplies',
    ],
    essentialPrecautions: [
      'Never walk, swim, or drive through moving floodwater; just 15 cm of moving water can knock you down',
      'Move essential documents, medicines, and electronics to upper floors before water rises',
      'Disconnect electrical mains if water approaches indoor floor level',
    ],
    guidance: {
      before: [
        'Know the elevation of your locality and the fastest route to higher ground or designated shelters.',
        'Store important identification, land records, and medications in waterproof pouches.',
        'Clear household storm drains and keep emergency drinking water and dry rations stocked.',
      ],
      during: [
        'Evacuate immediately when advised by authorities; do not wait for floodwaters to enter your home.',
        'Turn off main power and LPG valves before leaving if safe and dry to do so.',
        'Avoid bridges over fast-flowing streams and stay away from submerged utility poles.',
      ],
      after: [
        'Return home only after authorities declare the area safe and waters have receded.',
        'Drink only boiled or chlorinated water; discard food that contacted floodwater.',
        'Have an electrician inspect wet wiring before switching power back on.',
      ],
    },
  },
  {
    id: 'cyclone',
    name: 'Cyclone',
    category: 'Natural',
    imageUrl: GENERATED_IMAGES.cyclone,
    shortExplanation: 'Violent rotating storm system characterized by destructive gale-force winds, torrential rainbands, and severe atmospheric pressure drops.',
    possibleRisks: [
      'Uprooted trees, flying metal roofing sheets, and collapsed communication towers',
      'Widespread power grid outages and prolonged disruption of transport networks',
      'Severe flash flooding and coastal or inland storm inundation',
    ],
    essentialPrecautions: [
      'Monitor official meteorological bulletins and evacuate low-lying or fragile structures early',
      'Reinforce doors and window shutters; trim dead tree branches near buildings',
      'Keep battery-powered radios, power banks, and 72-hour emergency supplies ready',
    ],
    guidance: {
      before: [
        'Secure loose outdoor items, signage, and roof sheets that could become windborne hazards.',
        'Charge mobile phones, power banks, and emergency lanterns ahead of landfall.',
        'Verify your nearest cyclone shelter or reinforced concrete community hall.',
      ],
      during: [
        'Stay indoors in an interior windowless room on the lowest non-flooding floor.',
        'Do not go outside during a sudden calm pause—the cyclone eye wall will bring violent reverse winds.',
        'Keep away from glass windows and doors; keep emergency alerts active.',
      ],
      after: [
        'Wait for official all-clear announcements before stepping outdoors.',
        'Stay clear of dangling power cables, fallen trees, and waterlogged underpasses.',
        'Report blocked roads and utility hazards to municipal emergency helplines.',
      ],
    },
  },
  {
    id: 'landslide',
    name: 'Landslide',
    category: 'Natural',
    imageUrl: GENERATED_IMAGES.landslide,
    shortExplanation: 'Rapid downward movement of rock, soil, and debris along steep slopes—particularly relevant to Western Ghats ghat roads and hilly districts in Karnataka.',
    possibleRisks: [
      'Sudden burial or blockage of ghat highways, homes, and valley settlements',
      'Mudflows and rockfalls triggered by prolonged monsoon saturation',
      'Damming of local streams creating sudden upstream and downstream flood hazards',
    ],
    essentialPrecautions: [
      'Watch for early warning signs: new cracks in soil or walls, tilting trees, and sudden muddy water seepage',
      'Avoid travelling along steep ghat sections during red-alert monsoon downpours',
      'Evacuate perpendicular to the landslide path toward stable elevated ground',
    ],
    guidance: {
      before: [
        'Inspect hillside drainage channels around properties to prevent water pooling on slopes.',
        'Learn whether your area or commute route lies in a known geological slip zone.',
        'Recognize warning sounds such as rumbling earth, cracking trees, or shifting boulders.',
      ],
      during: [
        'Move quickly away from the path of the slide toward stable, unsloped ground.',
        'If driving on a ghat road, watch for collapsed pavement, falling rocks, and muddy runoff.',
        'If escape is impossible, curl into a tight ball indoors under solid cover and protect your head.',
      ],
      after: [
        'Stay away from the slide zone; secondary slides frequently follow the initial slope failure.',
        'Check for injured or trapped individuals near the perimeter without entering unstable debris.',
        'Report broken utility lines and road cracks to highway and disaster management officials.',
      ],
    },
  },
  {
    id: 'drought',
    name: 'Drought',
    category: 'Natural',
    visualIllustration: 'drought',
    shortExplanation: 'Extended deficiency in precipitation and groundwater recharge leading to severe water scarcity, crop stress, and public health challenges.',
    possibleRisks: [
      'Depletion of municipal reservoirs, borewells, and agricultural irrigation supply',
      'Increased incidence of heat stress, water contamination, and nutritional insecurity',
      'Elevated risk of dry vegetation fires and livestock distress',
    ],
    essentialPrecautions: [
      'Adopt strict household water conservation and rainwater harvesting practices',
      'Store potable drinking water safely in clean, covered containers to prevent contamination',
      'Follow local administrative water rationing schedules and agricultural advisories',
    ],
    guidance: {
      before: [
        'Install rainwater harvesting filters, repair leaking taps, and monitor local reservoir levels.',
        'Maintain hygienic potable water storage practices for household drinking needs.',
        'Coordinate with community water committees on equitable conservation measures.',
      ],
      during: [
        'Prioritize water usage strictly for drinking, cooking, and essential sanitation.',
        'Reuse greywater where safe for non-potable dust control or hardy plant maintenance.',
        'Protect vulnerable residents—elderly citizens and children—from dehydration and heat exhaustion.',
      ],
      after: [
        'Continue groundwater recharge practices even after initial rains return.',
        'Test and sanitize community wells and storage tanks before resuming normal distribution.',
        'Participate in local watershed restoration and check-dam maintenance.',
      ],
    },
  },
  {
    id: 'wildfire',
    name: 'Wildfire',
    category: 'Natural',
    imageUrl: GENERATED_IMAGES.wildfire,
    shortExplanation: 'Fast-spreading fire across dry forest edges, grasslands, or plantation zones driven by high winds, low humidity, and dry biomass.',
    possibleRisks: [
      'Rapid flame and ember advancement threatening forest-fringe villages and highways',
      'Dense smoke plumes causing severe respiratory distress and near-zero road visibility',
      'Destruction of ecological habitats, power corridors, and agricultural boundaries',
    ],
    essentialPrecautions: [
      'Maintain a clear firebreak zone free of dry leaves and flammable debris around buildings',
      'Never discard burning materials or leave open campfires unattended near dry scrub',
      'Keep N95 respirators or damp cotton cloths ready to reduce smoke inhalation during evacuation',
    ],
    guidance: {
      before: [
        'Clear dry brush, dead leaves, and flammable stacks within 10 meters of structures.',
        'Identify at least two smoke-free evacuation routes leading away from forested slopes.',
        'Prepare an emergency kit including goggles, masks, drinking water, and wool blankets.',
      ],
      during: [
        'Evacuate early when instructed by forest or fire officials; do not wait to see flames.',
        'Close all windows, vents, and doors to prevent flying embers from entering indoors.',
        'Breathe through a moist cloth or respirator close to the ground if caught near smoke.',
      ],
      after: [
        'Do not re-enter burned areas until firefighters confirm hot spots and embers are extinguished.',
        'Watch for ash pits, weakened tree trunks, and damaged overhead power cables.',
        'Ventilate indoor spaces carefully and clean ash residue using damp cloths.',
      ],
    },
  },
  {
    id: 'industrial-accident',
    name: 'Industrial Accident',
    category: 'Human-Made',
    visualIllustration: 'industrial',
    shortExplanation: 'Unplanned emergency inside factories, storage facilities, or utility plants involving machinery explosions, structural fires, or pressure vessel failures.',
    possibleRisks: [
      'Blast waves, high-temperature thermal radiation, and flying structural debris',
      'Release of toxic smoke plumes impacting surrounding residential sectors',
      'Secondary fires and disruption of industrial corridor transport',
    ],
    essentialPrecautions: [
      'Know the warning siren patterns and evacuation perimeters of nearby industrial zones',
      'Move crosswind or upwind from visible industrial smoke plumes',
      'Follow shelter-in-place or evacuation orders issued by industrial safety authorities',
    ],
    guidance: {
      before: [
        'Familiarize yourself with industrial hazard zones and community siren signals in your district.',
        'Ensure workplaces and campus laboratories maintain accessible fire extinguishers and clear exits.',
        'Keep emergency numbers for Fire & Rescue (101) and Disaster Management (112) saved.',
      ],
      during: [
        'Evacuate immediately along marked safety corridors away from the facility.',
        'If advised to shelter indoors, close all windows, doors, and air conditioning intakes.',
        'Never gather near an industrial incident site to watch—secondary explosions can occur.',
      ],
      after: [
        'Wait for official clearance confirming air quality and structural safety before returning.',
        'Seek immediate medical evaluation if exposed to fumes, heat, or blast debris.',
        'Document and report any property or environmental hazards to local authorities.',
      ],
    },
  },
  {
    id: 'chemical-spill',
    name: 'Chemical Spill',
    category: 'Human-Made',
    visualIllustration: 'chemical',
    shortExplanation: 'Accidental release of hazardous liquids, gases, or corrosive compounds during industrial handling, laboratory operations, or highway tanker transport.',
    possibleRisks: [
      'Acute respiratory irritation, chemical burns, or toxic vapor inhalation',
      'Contamination of local drainage channels, soil, and municipal water sources',
      'Flammable vapor ignition or reactive chemical clouds traveling downwind',
    ],
    essentialPrecautions: [
      'Never touch, smell, or walk through spilled liquids or unknown chemical powders',
      'Always move uphill and upwind from the spill source',
      'Seal indoor ventilation gaps with damp towels if instructed to shelter in place',
    ],
    guidance: {
      before: [
        'Learn basic hazardous material warning symbols and safety data protocols in labs and communities.',
        'Keep plastic sheeting, duct tape, and clean water available in your household preparedness kit.',
        'Know how to shut off household exhaust fans and HVAC units quickly.',
      ],
      during: [
        'If outdoors near a spill, cover your mouth and nose and move upwind and uphill immediately.',
        'If told to shelter in place, go to an interior above-ground room and seal door and window gaps.',
        'Avoid using open flames or switches that could ignite volatile chemical vapors.',
      ],
      after: [
        'If exposed to chemicals, remove contaminated outer clothing carefully and rinse skin with running water.',
        'Do not consume local tap water or uncovered food until authorities verify chemical safety.',
        'Follow hazmat decontamination and medical screening guidelines.',
      ],
    },
  },
];

export const PREPAREDNESS_GUIDE_SECTIONS = [
  {
    phase: 'BEFORE A DISASTER' as const,
    subtitle: 'Proactive Readiness & Planning',
    accentColor: 'sky',
    items: [
      'Prepare an emergency kit.',
      'Save important emergency contacts.',
      'Identify nearby safe locations.',
      'Understand local disaster risks.',
      'Prepare a family emergency plan.',
    ],
  },
  {
    phase: 'DURING A DISASTER' as const,
    subtitle: 'Immediate Protective Action',
    accentColor: 'orange',
    items: [
      'Stay calm.',
      'Follow official instructions.',
      'Move to designated safe locations when required.',
      'Avoid dangerous areas.',
      'Keep communication channels available.',
    ],
  },
  {
    phase: 'AFTER A DISASTER' as const,
    subtitle: 'Safe Recovery & Community Support',
    accentColor: 'purple',
    items: [
      'Check for injuries.',
      'Avoid damaged structures.',
      'Follow official recovery instructions.',
      'Report hazards.',
      'Help affected community members when safe.',
    ],
  },
];

export const INITIAL_CHECKLIST_ITEMS: PreparednessChecklistItem[] = [
  { id: 'before-1', phase: 'BEFORE A DISASTER', label: 'Prepare an emergency kit.', detail: 'Include 3-day water supply, dry food, first-aid kit, flashlight, whistle, and spare batteries.' },
  { id: 'before-2', phase: 'BEFORE A DISASTER', label: 'Save important emergency contacts.', detail: 'Store verified helpline numbers (112, 101, 108, 1077) on mobile phones and written cards.' },
  { id: 'before-3', phase: 'BEFORE A DISASTER', label: 'Identify nearby safe locations.', detail: 'Locate elevated grounds, community shelters, and primary evacuation routes near your home/campus.' },
  { id: 'before-4', phase: 'BEFORE A DISASTER', label: 'Understand local disaster risks.', detail: 'Review district vulnerability to monsoon floods, ghat landslides, or urban emergencies.' },
  { id: 'before-5', phase: 'BEFORE A DISASTER', label: 'Prepare a family emergency plan.', detail: 'Agree on meeting points, communication steps, and utility shutoff responsibilities.' },
  { id: 'during-1', phase: 'DURING A DISASTER', label: 'Stay calm.', detail: 'Assess surroundings clearly and avoid panic so you can execute safety steps methodically.' },
  { id: 'during-2', phase: 'DURING A DISASTER', label: 'Follow official instructions.', detail: 'Rely on verified disaster management broadcasts and local administration directives.' },
  { id: 'during-3', phase: 'DURING A DISASTER', label: 'Move to designated safe locations when required.', detail: 'Use recommended evacuation routes and avoid shortcuts through hazard zones.' },
  { id: 'during-4', phase: 'DURING A DISASTER', label: 'Avoid dangerous areas.', detail: 'Stay clear of floodwaters, unstable slopes, damaged buildings, and downed power lines.' },
  { id: 'during-5', phase: 'DURING A DISASTER', label: 'Keep communication channels available.', detail: 'Conserve mobile battery power and keep lines open for urgent emergency updates.' },
  { id: 'after-1', phase: 'AFTER A DISASTER', label: 'Check for injuries.', detail: 'Administer basic first aid and call medical response services for serious injuries.' },
  { id: 'after-2', phase: 'AFTER A DISASTER', label: 'Avoid damaged structures.', detail: 'Do not enter cracked buildings or flood-affected premises until declared structurally safe.' },
  { id: 'after-3', phase: 'AFTER A DISASTER', label: 'Follow official recovery instructions.', detail: 'Wait for all-clear notices and adhere to water safety and road reopening advisories.' },
  { id: 'after-4', phase: 'AFTER A DISASTER', label: 'Report hazards.', detail: 'Notify municipal or fire control rooms about fallen power lines, gas leaks, or blocked routes.' },
  { id: 'after-5', phase: 'AFTER A DISASTER', label: 'Help affected community members when safe.', detail: 'Assist elderly neighbors, children, and people with mobility needs once your area is secure.' },
];

export const DEMONSTRATION_ALERTS: DemoAlert[] = [
  {
    id: 'demo-alert-1',
    title: 'Heavy Monsoon Inflow & Low-Lying Flood Alert (Demo)',
    category: 'Flood & Hydrology',
    severity: 'Critical',
    location: 'Hemavathi Basin & Low-Lying Sectors, Hassan District (Demonstration)',
    description: 'Simulated scenario: Sustained heavy rainfall in catchment zones indicates rising water levels along low-lying drainage corridors and riverside causes.',
    dateTime: 'Demonstration Scenario · 14:30 IST',
    recommendedActions: [
      'Move livestock, vehicles, and essential household goods from low-lying floodplains to elevated sectors.',
      'Avoid crossing submerged causeways or walking near overflowing stormwater drains.',
      'Review nearest designated safe shelter routes on the evacuation map.',
    ],
  },
  {
    id: 'demo-alert-2',
    title: 'Western Ghats Slope Saturation & Landslide Watch (Demo)',
    category: 'Geological Hazard',
    severity: 'Warning',
    location: 'Sakleshpur – Shiradi Ghat Corridor, Hassan District (Demonstration)',
    description: 'Simulated scenario: Continuous 48-hour monsoon precipitation has saturated steep highway embankments along ghat road sections.',
    dateTime: 'Demonstration Scenario · 12:15 IST',
    recommendedActions: [
      'Postpone non-essential night travel through steep ghat sections during intense rainfall.',
      'Watch for mud runoff, falling stones, or road surface cracks.',
      'Follow highway patrol and district traffic diversion signage.',
    ],
  },
  {
    id: 'demo-alert-3',
    title: 'Cyclonic Wind & Thunderstorm Squall Line (Demo)',
    category: 'Meteorological',
    severity: 'Warning',
    location: 'Hassan Urban & Surrounding Taluks (Demonstration)',
    description: 'Simulated scenario: Outer convective rainbands from a coastal depression are forecast to bring gusty winds (50–60 km/h) and lightning activity.',
    dateTime: 'Demonstration Scenario · 10:00 IST',
    recommendedActions: [
      'Secure loose rooftop objects and avoid parking vehicles beneath large aging trees.',
      'Charge mobile devices and emergency lighting ahead of potential localized feeder trips.',
      'Remain indoors during active lightning squalls.',
    ],
  },
  {
    id: 'demo-alert-4',
    title: 'Campus & Ward Community Preparedness Drill Notice (Demo)',
    category: 'Preparedness Advisory',
    severity: 'Advisory',
    location: 'Salagame Road & MCE Campus Vicinity, Hassan (Demonstration)',
    description: 'Simulated scenario: Scheduled community awareness and evacuation route familiarization walkthrough for students and neighborhood residents.',
    dateTime: 'Demonstration Scenario · 09:00 IST',
    recommendedActions: [
      'Familiarize yourself with campus assembly points and primary evacuation exits.',
      'Verify that household and hostel emergency contact lists are up to date.',
      'Complete the community disaster preparedness feedback survey below.',
    ],
  },
];

export const HASSAN_DEMO_LOCATIONS: EvacuationLocation[] = [
  {
    id: 'loc-mce-campus',
    name: 'Malnad College of Engineering (MCE) Main Ground (Demo Assembly)',
    type: 'Assembly Point',
    area: 'Salagame Road, Rangoli Halla, Hassan',
    lat: 13.0238,
    lng: 76.1023,
    capacityDemo: '1,500+ Persons (Demonstration Data)',
    elevationNote: 'Elevated open campus ground (~945m ASL) clear of multi-story obstructions',
    routeDescription: 'Primary campus corridor via Salagame Main Road with dual gate access for emergency vehicles.',
    routeCoordinates: [
      [13.0195, 76.1018],
      [13.0214, 76.1020],
      [13.0238, 76.1023],
    ],
  },
  {
    id: 'loc-district-stadium',
    name: 'Hassan District Stadium Open Complex (Demo Safe Shelter)',
    type: 'Safe Shelter',
    area: 'Salagame Road / Stadium Road, Hassan',
    lat: 13.0148,
    lng: 76.1012,
    capacityDemo: '3,000+ Persons (Demonstration Data)',
    elevationNote: 'Wide open athletic complex suitable for large-scale community assembly and relief staging',
    routeDescription: 'Connected via Salagame Road and RC Road arterial corridors from central residential wards.',
    routeCoordinates: [
      [13.0085, 76.0998],
      [13.0115, 76.1005],
      [13.0148, 76.1012],
    ],
  },
  {
    id: 'loc-hims-hospital',
    name: 'HIMS District Teaching Hospital (Demo Emergency Medical Hub)',
    type: 'Medical Facility',
    area: 'Sri Chamarajendra Hospital Campus, RC Road, Hassan',
    lat: 13.0052,
    lng: 76.1010,
    capacityDemo: '24/7 Trauma & Triage Center (Demonstration Mapping)',
    elevationNote: 'Central district medical complex with ambulance bay access',
    routeDescription: 'Direct emergency corridor along B.M. Road and Race Course (RC) Road.',
    routeCoordinates: [
      [13.0033, 76.0965],
      [13.0042, 76.0988],
      [13.0052, 76.1010],
    ],
  },
  {
    id: 'loc-govt-college',
    name: 'Government Arts, Commerce & Science College Ground (Demo Shelter)',
    type: 'Safe Shelter',
    area: 'B.M. Road / Vidyanagar Corridor, Hassan',
    lat: 13.0096,
    lng: 76.0942,
    capacityDemo: '1,200+ Persons (Demonstration Data)',
    elevationNote: 'Reinforced institutional buildings and open courtyard away from low-lying drains',
    routeDescription: 'Accessible from B.M. Road and central bus stand perimeter.',
    routeCoordinates: [
      [13.0055, 76.0920],
      [13.0075, 76.0931],
      [13.0096, 76.0942],
    ],
  },
  {
    id: 'loc-dc-office',
    name: 'District Administrative Complex & Control Center (Demo Hub)',
    type: 'Emergency Command',
    area: 'B.M. Road, Hassan',
    lat: 13.0033,
    lng: 76.0965,
    capacityDemo: 'Coordination & Information Node (Demonstration Data)',
    elevationNote: 'Central administrative command location for district coordination simulations',
    routeDescription: 'Arterial connection via B.M. Road and N.R. Circle.',
    routeCoordinates: [
      [13.0010, 76.0930],
      [13.0021, 76.0948],
      [13.0033, 76.0965],
    ],
  },
];

export const EMERGENCY_CONTACTS: EmergencyContactItem[] = [
  {
    id: 'contact-er-112',
    category: 'Police',
    serviceName: 'National Emergency Response Support System (ERSS) / Police',
    contactNumber: '112',
    secondaryInfo: 'Police Control Room also reachable via 100 across India',
    isVerified: true,
    verificationLabel: 'Verified National Emergency Number (India)',
    coverageArea: 'All-India Unified Emergency Helpline (24/7 Toll-Free)',
  },
  {
    id: 'contact-fire-101',
    category: 'Fire and Rescue',
    serviceName: 'Fire and Emergency Services Control Room',
    contactNumber: '101',
    secondaryInfo: 'Immediate dispatch for structural fires, rescue, and hazardous incidents',
    isVerified: true,
    verificationLabel: 'Verified National Emergency Number (India)',
    coverageArea: 'Karnataka State Fire & Emergency Services / National 101',
  },
  {
    id: 'contact-ambulance-108',
    category: 'Ambulance',
    serviceName: 'Arogya Kavacha Emergency Ambulance Service',
    contactNumber: '108',
    secondaryInfo: 'Emergency medical transport & trauma response',
    isVerified: true,
    verificationLabel: 'Verified Emergency Medical Helpline (India / Karnataka)',
    coverageArea: '24/7 Emergency Medical & Ambulance Network',
  },
  {
    id: 'contact-disaster-1077',
    category: 'Disaster Management',
    serviceName: 'District Disaster Management Control Room Helpline',
    contactNumber: '1077',
    secondaryInfo: 'State Disaster Management Helpline: 1070 / NDMA Helpline: 1078',
    isVerified: true,
    verificationLabel: 'Verified National & District Disaster Helpline Shortcodes',
    coverageArea: 'District & State Emergency Operations Centers',
  },
  {
    id: 'contact-local-admin-sample',
    category: 'Local Administration',
    serviceName: 'Local Municipal & Ward Coordination Desk (Demonstration Sample)',
    contactNumber: 'Sample Data — Consult Official District Directory',
    secondaryInfo: 'Placeholder for ward-level nodal officer & campus safety extension numbers',
    isVerified: false,
    verificationLabel: 'Sample Demonstration Entry — Not an Official Helpline',
    coverageArea: 'Hassan Municipal / Campus Demonstration Node',
  },
];

export const ARCHITECTURE_NODES = [
  {
    id: 1,
    title: 'Community / Citizens',
    role: 'Primary Stakeholders & Ground Reporters',
    description: 'Access preparedness resources, view evacuation routes, submit community feedback, and receive alerts.',
  },
  {
    id: 2,
    title: 'Information Collection',
    role: 'Input & Field Data Ingestion',
    description: 'Aggregates hazard reports, community survey responses, and environmental risk observations.',
  },
  {
    id: 3,
    title: 'Centralized Server',
    role: 'Core Orchestration & Redundancy Engine',
    description: 'Manages alert distribution, data storage, and user authentication with redundancy for high reliability.',
  },
  {
    id: 4,
    title: 'User Authentication',
    role: 'Role & Access Verification',
    description: 'Secures administrative broadcast controls, responder coordination access, and verified reporting.',
  },
  {
    id: 5,
    title: 'Disaster Information Database',
    role: 'Structured Knowledge & GIS Repository',
    description: 'Stores disaster safety protocols, mapped hazard zones, shelter locations, and emergency contact directories.',
  },
  {
    id: 6,
    title: 'Alert Distribution System',
    role: 'Multi-Channel Warning Engine',
    description: 'Routes severity-graded alerts across proposed SMS gateways, mobile apps, and community broadcast dashboards.',
  },
  {
    id: 7,
    title: 'Emergency Response Teams',
    role: 'First Responders & Relief Agencies',
    description: 'Receives coordinated situational awareness to deploy rescue units and allocate relief resources.',
  },
];

export const PROPOSED_CORE_FEATURES = [
  'Real-time emergency alerts through SMS, mobile apps and community broadcast systems.',
  'Location-based information delivery.',
  'Integrated emergency contact directory.',
  'Interactive maps with evacuation routes and shelters.',
  'Live disaster updates and situational awareness dashboard.',
  'Two-way community communication.',
  'Multiple-language support.',
];

export const METHODOLOGY_STAGES = [
  {
    stage: '01',
    title: 'Community Engagement',
    description: 'Interacting with local residents and students to evaluate existing emergency awareness, alert habits, and shelter knowledge.',
  },
  {
    stage: '02',
    title: 'System Design',
    description: 'Architecting a centralized, user-friendly platform combining disaster education, alert dashboards, and evacuation mapping.',
  },
  {
    stage: '03',
    title: 'Information Gathering',
    description: 'Compiling authoritative safety guidelines across natural and human-made hazards alongside verified emergency helplines.',
  },
  {
    stage: '04',
    title: 'Risk Assessment',
    description: 'Analyzing regional vulnerabilities—such as monsoon flooding, ghat slope instability, and urban industrial hazards.',
  },
  {
    stage: '05',
    title: 'Data Collection',
    description: 'Structuring community survey responses, shelter coordinates, and preparedness checklists into an accessible information system.',
  },
];

export const EXPECTED_OUTCOMES = [
  {
    title: 'Improved Awareness',
    description: 'Improved disaster awareness and community preparedness.',
    metricTag: 'Preparedness Education',
  },
  {
    title: 'Faster Response',
    description: 'Rapid emergency alert dissemination to reduce critical response time.',
    metricTag: 'Alert Dissemination',
  },
  {
    title: 'Enhanced Coordination',
    description: 'Stronger connections between communities and emergency response agencies.',
    metricTag: 'Agency Alignment',
  },
  {
    title: 'Reduced Impact',
    description: 'Timely and accurate information can help reduce casualties and property damage.',
    metricTag: 'Community Resilience',
  },
];
