import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCJ7HP7-RNO9M86iSgqwvA1GpnIpcpNre8",
  authDomain: "sigmaconstruction-gkdev.firebaseapp.com",
  projectId: "sigmaconstruction-gkdev",
  storageBucket: "sigmaconstruction-gkdev.firebasestorage.app",
  messagingSenderId: "77413945217",
  appId: "1:77413945217:web:d14bbfea5794ad62572280",
  measurementId: "G-VDWCTKPMFK"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const PROJECTS = [
  {
    id: 'proj-01-villa-alpha',
    name: 'VILLA ALPHA',
    slug: 'villa-alpha',
    projectNumber: 'SIGMA / 001',
    category: 'Residential',
    location: 'Varna, Bulgaria',
    year: '2026',
    status: 'PUBLISHED',
    client: 'Private Client',
    area: '1,240 m²',
    duration: '14 MONTHS',
    teamSize: '24 SPECIALISTS',
    shortDescription: 'High-end cantilevered coastal residence integrating raw exposed concrete, frameless structural glass, and geothermal energy.',
    description: 'Villa Alpha is a landmark residential project sculpted into the coastal topography of Varna. Designed with dramatic horizontal cantilevers, the structure floats above the landscape, framing panoramic vistas of the Black Sea. Engineering challenges included anchoring into complex geological strata through post-tensioned foundation micro-piles and installing hurricane-rated minimal structural glazing.',
    mainImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
    gallery: [
      { id: 'va-1', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop', caption: 'North-East Facade Cantilever & Pool Deck', isCover: true },
      { id: 'va-2', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop', caption: 'Double-Height Living Pavilion & Polished Concrete Finish' },
      { id: 'va-3', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop', caption: 'Architectural Staircase & Skylight Structural Core' },
      { id: 'va-4', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop', caption: 'Evening Luminescence & Integrated Landscape Lighting' },
    ],
    architect: 'Sigma Studio in collaboration with Atelier V',
    engineer: 'Dr. Eng. M. Todorov, P.E.',
    constructionManager: 'K. Dimitrov, Head of Residential Operations',
    technologies: [
      '3D BIM Modeling & Clash Detection',
      'Geothermal Sub-Slab Energy Grid',
      'Post-Tensioned Concrete Terraces',
      'Dynamic Motorized Solar Shading',
      'Smart Sensor Structural Monitoring',
    ],
    materials: [
      'Architectural Fair-Faced Exposed Concrete (C35/45)',
      'Low-E Acoustic Triple Glazing (Saint-Gobain)',
      'Thermal-Treated Siberian Larch Slats',
      'Matte Black Anodized Structural Aluminum Profiles (Schüco)',
    ],
    stats: {
      concretePoured: '850 m³',
      steelUsed: '140 TONS',
      glassInstalled: '420 m²',
      energyRating: 'A+ PASSIVE',
    },
    order: 1,
    featured: true,
    createdAt: '2026-01-10T00:00:00.000Z',
    updatedAt: '2026-01-10T00:00:00.000Z',
  },
  {
    id: 'proj-02-nexus-tower',
    name: 'NEXUS COMMERCIAL TOWER',
    slug: 'nexus-commercial-tower',
    projectNumber: 'SIGMA / 002',
    category: 'Commercial',
    location: 'Sofia, Bulgaria',
    year: '2025',
    status: 'PUBLISHED',
    client: 'Nordic Real Estate Fund',
    area: '28,500 m²',
    duration: '22 MONTHS',
    teamSize: '140 SPECIALISTS',
    shortDescription: '22-storey Class A office skyscraper with unitized double-skin glass facade, LEED Platinum certification, and column-free floor plates.',
    description: 'Nexus Tower is a high-rise office development in Sofia’s primary business corridor. Featuring a central high-strength concrete core and post-tensioned floor slabs that eliminate interior columns, the building achieves maximum usable floor area and exceptional spatial flexibility.',
    mainImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    gallery: [
      { id: 'nt-1', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop', caption: 'Tower Exterior & High-Reflective Double-Skin Envelope', isCover: true },
      { id: 'nt-2', url: 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f7?q=80&w=2070&auto=format&fit=crop', caption: 'Ground Lobby Structural Trusses & Triple-Height Glazing' },
      { id: 'nt-3', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop', caption: 'Typical Column-Free Office Level with 360-Degree Views' },
    ],
    architect: 'Foster & Partners Associate Studio',
    engineer: 'Sigma Structural Engineering Division',
    constructionManager: 'V. Stoianov, Senior Project Director',
    technologies: [
      '4D BIM Construction Scheduling',
      'Self-Climbing Hydraulic Formwork System',
      'Automated Building Management System (BMS)',
      'High-Speed Regenerative Elevators',
      'Unitized Facade Pre-fabrication',
    ],
    materials: [
      'High-Strength Reinforced Concrete (C50/60)',
      'Unitized Double-Skin Glazed Curtain Wall',
      'Recycled Structural Steel S355',
      'Acoustic Perforated Metal Ceilings',
    ],
    stats: {
      concretePoured: '14,200 m³',
      steelUsed: '2,800 TONS',
      glassInstalled: '12,400 m²',
      energyRating: 'LEED PLATINUM',
    },
    order: 2,
    featured: true,
    createdAt: '2026-01-08T00:00:00.000Z',
    updatedAt: '2026-01-08T00:00:00.000Z',
  },
  {
    id: 'proj-03-aurora-logistics',
    name: 'AURORA LOGISTICS HUB',
    slug: 'aurora-logistics-hub',
    projectNumber: 'SIGMA / 003',
    category: 'Industrial',
    location: 'Plovdiv, Bulgaria',
    year: '2025',
    status: 'PUBLISHED',
    client: 'TransEuro Logistics AG',
    area: '45,000 m²',
    duration: '11 MONTHS',
    teamSize: '85 SPECIALISTS',
    shortDescription: 'Next-generation automated logistics and distribution terminal with laser-screeded superflat industrial flooring and solar roof.',
    description: 'The Aurora Logistics Hub was executed on a fast-track 11-month timeline. The terminal incorporates 45,000 square meters of high-tolerance superflat industrial flooring engineered to DIN 18202 standards, supporting autonomous guided vehicles (AGV) and 14-meter high-bay racking systems.',
    mainImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
    gallery: [
      { id: 'al-1', url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop', caption: 'Main Logistics Bay & 42 Hydraulic Dock Levelers', isCover: true },
      { id: 'al-2', url: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070&auto=format&fit=crop', caption: 'Steel Portal Frame & Insulated PIR Sandwich Panels' },
    ],
    architect: 'Industrial Infrastructure Design Bureau',
    engineer: 'Sigma Civil & Structural Dept.',
    constructionManager: 'I. Petrov, Industrial Operations Director',
    technologies: [
      'Laser-Guided Screed Superflat Concrete Pouring',
      '2.4 MWp Rooftop Photovoltaic Energy Plant',
      'FM Global Compliant ESFR Fire Suppression System',
      'Automated Dock Management Telemetry',
    ],
    materials: [
      'Steel Fiber-Reinforced Jointless Concrete Slabs',
      'Precast Concrete Columns & Beams',
      'High-Density PIR Insulated Facade Panels',
      'TPO Single-Ply Reflective Membrane Roofing',
    ],
    stats: {
      concretePoured: '9,800 m³',
      steelUsed: '1,950 TONS',
      glassInstalled: '850 m²',
      energyRating: 'BREEAM EXCELLENT',
    },
    order: 3,
    featured: true,
    createdAt: '2026-01-05T00:00:00.000Z',
    updatedAt: '2026-01-05T00:00:00.000Z',
  },
  {
    id: 'proj-04-heritage-restoration',
    name: 'HERITAGE MODERNIZATION',
    slug: 'heritage-modernization',
    projectNumber: 'SIGMA / 004',
    category: 'Renovation',
    location: 'Sofia, Bulgaria',
    year: '2024',
    status: 'PUBLISHED',
    client: 'Ministry of Culture & Private Consortium',
    area: '4,600 m²',
    duration: '16 MONTHS',
    teamSize: '45 SPECIALISTS',
    shortDescription: 'Delicate structural stabilization, seismic retrofitting, and contemporary glass-and-steel interior insertion in a 1912 neoclassical monument.',
    description: 'This conservation and adaptive reuse project preserved the historic neoclassical facade while completely gutting and re-engineering the interior.',
    mainImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop',
    gallery: [
      { id: 'hm-1', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop', caption: 'Restored Neoclassical Facade & Structural Glazing Crown', isCover: true },
      { id: 'hm-2', url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2062&auto=format&fit=crop', caption: 'Internal Structural Steel Atrium & Floating Walkways' },
    ],
    architect: 'Historical Architecture Preservation Group',
    engineer: 'Prof. Eng. S. Radev, Seismic Specialist',
    constructionManager: 'M. Vasilev, Conservation Lead',
    technologies: [
      'High-Definition 3D LiDAR Scanning & Photogrammetry',
      'Carbon Fiber Reinforced Polymer (CFRP) Strengthening',
      'Micro-Piling Underpinning Adjacent to Underground Metro',
      'Humidity & Micro-Climate Control HVAC',
    ],
    materials: [
      'Original Restored Limestone & Sandstone Blocks',
      'Structural Steel S355 Internal Exoskeleton',
      'CFRP Structural Wrapping Composites',
      'Handcrafted Cast Iron & Solid Oak Detailing',
    ],
    stats: {
      concretePoured: '620 m³',
      steelUsed: '380 TONS',
      glassInstalled: '940 m²',
      energyRating: 'CLASS A',
    },
    order: 4,
    featured: true,
    createdAt: '2026-01-02T00:00:00.000Z',
    updatedAt: '2026-01-02T00:00:00.000Z',
  },
];

const SERVICES = [
  {
    id: 'serv-01-general-contracting',
    name: 'General Contracting & IPD Delivery',
    slug: 'general-contracting',
    number: '01',
    category: 'Construction Management',
    shortDescription: 'Turnkey prime general contracting from ground excavation to occupancy sign-off with guaranteed cost and timeline.',
    description: 'Sigma Construction acts as the single-point prime general contractor for complex private and institutional construction projects.',
    iconName: 'Building2',
    order: 1,
    status: 'PUBLISHED',
    featured: true,
    deliverables: [
      'Integrated Project Delivery (IPD) Leadership',
      'Guaranteed Maximum Price (GMP) Contracting',
      'Total Site Logistics & Health Safety Management',
      'Direct-Employed Specialized Trade Crews',
      'Full Statutory Permitting & Act 16 Commissioning',
    ],
    technologies: [
      'Cloud Construction Management Platform',
      'Daily Geodetic Drone Mapping',
      'Real-Time Material Delivery Telemetry',
      'Automated Quality Inspection Checklists',
    ],
    stats: { completedProjects: '45+ Turnkey Sites', onTimeDelivery: '99.4%', safetyRecord: 'Zero Lost-Time Incidents', clientSatisfaction: '98.5%' },
    mainImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop',
    createdAt: '2026-01-10T00:00:00.000Z',
    updatedAt: '2026-01-10T00:00:00.000Z',
  },
  {
    id: 'serv-02-structural-engineering',
    name: 'Structural & Seismic Engineering',
    slug: 'structural-engineering',
    number: '02',
    category: 'Engineering & Design',
    shortDescription: 'Advanced structural calculations, deep foundation engineering, and seismic Eurocode 8 compliance.',
    description: 'Our in-house structural engineering division delivers finite element computational modeling and dynamic seismic analysis for challenging architectural forms.',
    iconName: 'Cpu',
    order: 2,
    status: 'PUBLISHED',
    featured: true,
    deliverables: [
      'Nonlinear Dynamic Seismic Time-History Analysis',
      'Post-Tensioned Concrete Slab Design & Execution',
      'Deep Foundation Piling & Micro-Piling Calculations',
      'Heavy Structural Steel Joint Optimization',
    ],
    technologies: [
      'ETABS & SAP2000 Finite Element Software',
      'Automated Rebar Clash Detection LOD 400',
      'In-Situ Ultrasonic Concrete Integrity Testing',
    ],
    stats: { completedProjects: '120+ Structural Designs', onTimeDelivery: '100%', safetyRecord: 'Class IX Seismic Rated', clientSatisfaction: '99.0%' },
    mainImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop',
    createdAt: '2026-01-09T00:00:00.000Z',
    updatedAt: '2026-01-09T00:00:00.000Z',
  },
  {
    id: 'serv-03-bim-digital-twins',
    name: '4D BIM & Digital Twin Management',
    slug: 'bim-digital-twins',
    number: '03',
    category: 'Digital Construction',
    shortDescription: 'End-to-end building information modeling (LOD 400), virtual pre-assembly, and operational digital twins.',
    description: 'We construct every building virtually before breaking ground on the actual site.',
    iconName: 'Layers',
    order: 3,
    status: 'PUBLISHED',
    featured: true,
    deliverables: [
      'Multi-Disciplinary 3D Clash Detection & Resolution',
      '4D Schedule Timeline Virtualization',
      '5D Cost Estimation & Material Quantity Extraction',
      'LOD 500 As-Built Operational Digital Twin Handover',
    ],
    technologies: [
      'Autodesk Revit & Navisworks Coordination',
      'Robotic Leica 3D Laser Scanning on Site',
      'OpenBIM IFC Standards Compliance',
    ],
    stats: { completedProjects: '100% BIM Mandate', onTimeDelivery: 'Zero Field Clashes', safetyRecord: 'LOD 400 Certified', clientSatisfaction: '99.2%' },
    mainImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2062&auto=format&fit=crop',
    createdAt: '2026-01-08T00:00:00.000Z',
    updatedAt: '2026-01-08T00:00:00.000Z',
  },
  {
    id: 'serv-04-facade-envelopes',
    name: 'High-Performance Facade Systems',
    slug: 'facade-envelopes',
    number: '04',
    category: 'Architectural Envelopes',
    shortDescription: 'Unitized curtain walls, structural glass facades, and bespoke architectural metal claddings.',
    description: 'Sigma engineers and installs bespoke high-performance building envelopes capable of withstanding extreme thermal differentials and wind loads.',
    iconName: 'ShieldCheck',
    order: 4,
    status: 'PUBLISHED',
    featured: true,
    deliverables: [
      'Unitized Glass Curtain Wall Fabrication & Crane Installation',
      'Architectural Ventilated Facade Systems (Stone, Ceramic, Metal)',
      'Double-Skin Acoustic Thermal Buffers',
      'Wind Tunnel Aerodynamic Testing Verification',
    ],
    technologies: [
      'Thermally Broken Triple Glazing with Solar Control Coatings',
      'Precision CNC Structural Silicone Sealing',
      'Thermal Imaging & In-Situ Air Infiltration Testing',
    ],
    stats: { completedProjects: '65,000+ m² Installed', onTimeDelivery: '99.1%', safetyRecord: 'Hurricane-Proof Rated', clientSatisfaction: '98.8%' },
    mainImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    createdAt: '2026-01-07T00:00:00.000Z',
    updatedAt: '2026-01-07T00:00:00.000Z',
  },
];

async function seed() {
  console.log('🚀 Connecting to Firebase (sigmaconstruction-gkdev)...');
  
  const adminEmail = 'admin@sigmaconstruction.com';
  const adminPassword = 'SigmaAdmin2026!';

  try {
    const cred = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
    console.log(`🔑 Authenticated (created): ${cred.user.email}`);
  } catch (err) {
    if (err.code === 'auth/email-already-in-use') {
      const cred = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
      console.log(`🔑 Authenticated (signed in): ${cred.user.email}`);
    } else {
      console.log(`ℹ️ Auth note: ${err.message}`);
    }
  }

  // 1. Projects
  console.log('📦 Seeding projects collection in Firestore...');
  for (const proj of PROJECTS) {
    await setDoc(doc(db, 'projects', proj.id), proj, { merge: true });
    console.log(`   ✓ Project: ${proj.name}`);
  }

  // 2. Services
  console.log('⚙️ Seeding services collection in Firestore...');
  for (const serv of SERVICES) {
    await setDoc(doc(db, 'services', serv.id), serv, { merge: true });
    console.log(`   ✓ Service: ${serv.name}`);
  }

  // 3. Site Settings
  console.log('🌐 Seeding siteSettings collection in Firestore...');
  await setDoc(doc(db, 'siteSettings', 'global'), {
    siteName: 'Sigma Construction',
    tagline: 'We Build What Comes Next',
    companyName: 'Sigma Construction Ltd.',
    contactEmail: 'contact@sigmaconstruction.com',
    contactPhone: '+359 2 987 6543',
    address: '84 Tsar Osvoboditel Blvd., Sofia 1000, Bulgaria',
    heroBadge: '00 / INTRODUCTION',
    heroHeadingLine1: 'WE BUILD',
    heroHeadingLine2: 'WHAT COMES NEXT.',
    heroSubtitle: 'High-performance construction and structural engineering. We deliver landmark commercial and residential developments with surgical precision.',
    updatedAt: new Date().toISOString(),
  }, { merge: true });
  console.log('   ✓ Global settings seeded.');

  console.log('\n🎉 ALL SAMPLE DATA SUCCESSFULLY INSERTED INTO FIRESTORE DATABASE!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Error seeding Firestore:', err);
  process.exit(1);
});
