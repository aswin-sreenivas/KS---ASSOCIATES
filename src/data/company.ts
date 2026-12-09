/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Official Company Data, Branding & Extracted Project Materials
 */

// Import extracted official PDF architectural renders and drawings
import bcroadRender from '@/src/assets/pdf_extracts/bcroad_3d_render.webp';
import bcroadSitePlan from '@/src/assets/pdf_extracts/bcroad_siteplan.webp';
import bcroadFloorPlanGf from '@/src/assets/pdf_extracts/bcroad_floorplan_gf.webp';
import bcroadFloorPlanFf from '@/src/assets/pdf_extracts/bcroad_floorplan_ff.webp';

import chungamRender from '@/src/assets/pdf_extracts/chungam_3d_render.webp';
import chungamSitePlan from '@/src/assets/pdf_extracts/chungam_siteplan.webp';
import chungamFloorPlan from '@/src/assets/pdf_extracts/chungam_floorplan.webp';

import idimuzhikkalRender from '@/src/assets/pdf_extracts/idimuzhikkal_3d_render.webp';
import idimuzhikkalSitePlan from '@/src/assets/pdf_extracts/idimuzhikkal_siteplan.webp';
import idimuzhikkalFloorPlan from '@/src/assets/pdf_extracts/idimuzhikkal_floorplan.webp';

import royalVillaRender from '@/src/assets/pdf_extracts/royalvilla_3d_render.webp';
import royalVillaSitePlan from '@/src/assets/pdf_extracts/royalvilla_siteplan.webp';
import royalVillaFloorPlan from '@/src/assets/pdf_extracts/royalvilla_floorplan.webp';

// High-end supporting engineering & credentials visuals
import constructionRccImg from '@/src/assets/images/ks_construction_rcc_1793621557021.jpg';
import surveyingSiteImg from '@/src/assets/images/ks_surveying_site_1793621570744.jpg';
import demoExteriorImg from '@/src/assets/images/ks_hero_exterior_2_1793621489483.jpg';
import demoModernVillaImg from '@/src/assets/images/ks_hero_render_1793621473732.jpg';
import clientSiteHandoverImg from '@/src/assets/images/client_site_handover_1796557233076.jpg';

// Optimized WebP derivatives for card thumbnails and non-lightbox previews
import bcroadThumbWebp from '@/src/assets/optimized/bcroad_3d_thumb.webp';
import chungamThumbWebp from '@/src/assets/optimized/chungam_3d_thumb.webp';
import idimuzhikkalThumbWebp from '@/src/assets/optimized/idimuzhikkal_3d_thumb.webp';
import royalVillaThumbWebp from '@/src/assets/optimized/royalvilla_3d_thumb.webp';
import constructionRccWebp from '@/src/assets/optimized/ks_construction_rcc.webp';
import surveyingSiteWebp from '@/src/assets/optimized/ks_surveying_site.webp';
import demoExteriorWebp from '@/src/assets/optimized/ks_hero_exterior_2.webp';
import demoModernVillaWebp from '@/src/assets/optimized/ks_hero_render.webp';
import clientSiteHandoverWebp from '@/src/assets/optimized/client_site_handover.webp';
import bcroadFloorPlanGfWebp from '@/src/assets/optimized/bcroad_floorplan_gf.webp';
import selmecCertWebp from '@/src/assets/optimized/selmec_certificate_2026.webp';
import selmecCertThumbWebp from '@/src/assets/optimized/selmec_certificate_2026_thumb.webp';

export const SELMEC_CERTIFICATE_PDF = '/assets/aistudio/selmec_20261209_0001_cf2ceb21.pdf';

export const CLIENT_LOGOS = {
  selmec: '/assets/aistudio/selmec_731928b4.png',
  pwdKerala: '/assets/aistudio/pwd_kerala.jpg_e79f1b24.jpeg',
  royalGroup: '/assets/aistudio/royal.jpg_73e391e9.jpeg',
  elitepath: '/assets/aistudio/Modern_EPC_Contractor_Logo_d6e90aee.png',
  moonTouch: '/assets/aistudio/moontouch.jpg_e606a2f8.jpeg',
} as const;

export interface CompanyInfo {
  name: string;
  fullName: string;
  tagline: string;
  industry: string;
  description: string;
  phone: string;
  displayPhone: string;
  email: string;
  address: {
    line1: string;
    landmark: string;
    postOffice: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    country: string;
    full: string;
  };
  gstin: string;
  whatsappNumber: string;
  displayWhatsApp: string;
  whatsappMessage: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapUrl: string;
}

export const COMPANY_INFO: CompanyInfo = {
  name: 'K S Associates',
  fullName: 'KS ASSOCIATES ENGINEERING CONSTRUCTION AND SURVEY',
  tagline: 'Building Trust. Creating Landmarks.',
  industry: 'Civil Engineering',
  description:
    "We are a civil engineering and construction company committed to delivering high-quality construction solutions with excellence, reliability and professionalism. Our services focus on planning, designing and executing construction projects with attention to quality, safety and customer satisfaction. We aim to turn our clients' visions into reality through innovative ideas, skilled workmanship and strong foundations.",
  phone: '+919947333150',
  displayPhone: '+91 99473 33150',
  email: 'ksassociatesferoke@gmail.com',
  address: {
    line1: 'FM 5/995, 1st Floor',
    landmark: 'Farook Hospital Complex',
    postOffice: 'P.O. Feroke',
    city: 'Calicut (Kozhikode)',
    district: 'Kozhikode',
    state: 'Kerala',
    pincode: '673631',
    country: 'India',
    full: 'FM 5/995, 1st Floor, Farook Hospital Complex, P.O. Feroke, Calicut (Kozhikode) – 673631, Kerala',
  },
  gstin: '32GDMPS7866H2ZR',
  whatsappNumber: '919947333150',
  displayWhatsApp: '+91 99473 33150',
  whatsappMessage:
    'Hello K S Associates, I would like to enquire about your civil engineering and construction services.',
  coordinates: {
    lat: 11.1773509,
    lng: 75.8306698,
  },
  mapUrl: 'https://www.google.com/maps?q=11.1773509,75.8306698&z=17&hl=en',
};

export const BRAND_COLORS = {
  deepOliveGreen: '#343A24',
  mutedGoldenBeige: '#C6A65B',
  pureWhite: '#FFFFFF',
  warmIvory: '#F5F4EF',
  darkCharcoal: '#292B27',
};

export interface ServiceItem {
  id: 'construction' | 'survey';
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  scopePoints: string[];
  image: string;
  thumbnailWebp?: string;
  highlightText: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'construction',
    number: '01',
    title: 'Construction',
    shortDescription:
      'From structural execution to building construction, K S Associates focuses on planned execution, engineering standards and quality-oriented construction work.',
    fullDescription:
      'Our construction capabilities emphasize disciplined engineering execution, rigorous site supervision, and structural adherence to approved working drawings. We undertake comprehensive building construction and subcontract structural works spanning reinforced cement concrete (RCC) foundations, robust column placement, beam layout, and solid slab casting.',
    scopePoints: [
      'Subcontract Structural Civil Works',
      'RCC Foundations, Footings & Grade Beams',
      'Engineered Columns, Beams & Floor Slabs',
      'Strict Adherence to Structural Drawings & Schedules',
      'Quality Materials Management & Concrete Quality Control',
      'On-site Engineering Coordination & Supervision',
    ],
    image: constructionRccImg,
    thumbnailWebp: constructionRccWebp,
    highlightText: 'Engineered Structural Execution & RCC Works',
  },
  {
    id: 'survey',
    number: '02',
    title: 'Survey',
    shortDescription:
      'Digital land surveying, route & road surveys, setting-out, earthwork quantity calculations, and satellite mapping for informed planning.',
    fullDescription:
      'Every dependable architectural, civil, and infrastructure project begins with uncompromising ground truth. Our surveying division provides Digital Land Surveys (topographical and contour mapping), Road & Route Surveys (DPR preparation, feasibility studies, canal/pipeline alignments, and quantity estimation), Satellite & Aerial Surveys (GPS control points and MoEF clearance documentation), Setting-Out Surveys, As-Built Building Documentation, Earth Cutting & Filling Quantity Calculations, and Land Development layout design.',
    scopePoints: [
      'Digital Land Survey (Topographical, Contour & Boundary)',
      'Road & Route Survey (DPR, Feasibility, Canal & Pipeline)',
      'Setting-Out Survey (Pile, Column, Plot & Vertical Checking)',
      'Satellite & Aerial Survey (GPS Control & MoEF Documentation)',
      'Earth Cutting, Filling & Quantity Calculation',
      'As-Built Building Documentation & Bathymetric Surveys',
      'Land Development Layout Design, Estimation & PMC',
      'Survey Training (Total Station & DGPS Instruments)',
    ],
    image: surveyingSiteImg,
    thumbnailWebp: surveyingSiteWebp,
    highlightText: 'Digital Land Survey, Setting-Out & Route Mapping',
  },
];

export interface DrawingItem {
  label: string;
  type: 'exterior' | 'floorplan' | 'siteplan';
  image: string;
  caption?: string;
}

export interface ProjectClientDetails {
  name: string;
  contactPerson?: string;
  sector: string;
  engagementScope: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  projectType:
    | 'Commercial Building'
    | 'Apartment Building'
    | 'Residential Building'
    | 'Villa Project'
    | 'Structural Works'
    | 'Road Survey & Works';
  category: 'construction' | 'survey';
  status: 'Ongoing' | 'Upcoming' | 'Completed' | 'Proposed';
  location: string;
  client: ProjectClientDetails;
  verified: boolean;
  image: string;
  thumbnailWebp?: string;
  cadDrawing?: string;
  drawings?: DrawingItem[];
  areaDetails?: {
    label: string;
    area: string;
  }[];
  totalArea?: string;
  availableMaterials: string[];
  description: string;
  hasBlueprintPlaceholder?: boolean;
  subcontractDetails?: {
    certifyingAuthority: string;
    certificationDate: string;
    mainContractorNotes: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bc-road-building',
    title: 'Illikkal Buildings at Beypore',
    projectType: 'Commercial Building',
    category: 'construction',
    status: 'Ongoing',
    location: 'BC Road Junction, Beypore – Feroke, Kerala',
    client: {
      name: 'Illikkal Group Commercial Developments',
      contactPerson: 'Abdul Majeed Illikkal (Managing Partner)',
      sector: 'Commercial Retail & Office',
      engagementScope: 'Commercial Building Planning, Site Layout & 3-Level Floor Plans (194.95 sqm)',
    },
    verified: true,
    image: bcroadRender,
    thumbnailWebp: bcroadThumbWebp,
    cadDrawing: bcroadFloorPlanGf,
    drawings: [
      {
        label: 'Exterior Elevation View',
        type: 'exterior',
        image: bcroadRender,
        caption: 'Illikkal Building commercial storefront with glass facade and illuminated interior',
      },
      {
        label: 'Ground Floor Plan (76.91 sqm)',
        type: 'floorplan',
        image: bcroadFloorPlanGf,
        caption: 'Shop 1 (3.00x6.00m), Shop 2 (3.00x4.40m), Shop 3 (3.00x6.00m), Twin Toilets',
      },
      {
        label: 'First Floor Plan (100.68 sqm)',
        type: 'floorplan',
        image: bcroadFloorPlanFf,
        caption: 'First Floor commercial layout, front passage and toilet',
      },
      {
        label: 'Site Plan & Road Network',
        type: 'siteplan',
        image: bcroadSitePlan,
        caption: 'Access from Military Road, to Beypore Beach, Cheruvannur Road & 4 car parks',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor', area: '76.91 sqm' },
      { label: 'First Floor', area: '100.68 sqm' },
      { label: 'Second Floor', area: '17.36 sqm' },
    ],
    totalArea: '194.95 sqm',
    availableMaterials: [
      'Site Plan (Military Rd / Beypore Beach Rd)',
      'Ground Floor Plan (76.91 sqm)',
      'First Floor Plan (100.68 sqm)',
      'Second Floor Plan (17.36 sqm)',
      'Architectural Exterior Elevation',
    ],
    description:
      'Ongoing multi-level contemporary commercial development (Illikkal Buildings) near Beypore and BC Road Junction, Feroke. Features expansive street-level boutique display glass, terracotta jaali accents, upper balcony with glass railings, and paved vehicle parking.',
  },
  {
    id: 'chungam-flat-feroke',
    title: 'Apartment Building at Chungam',
    projectType: 'Apartment Building',
    category: 'construction',
    status: 'Proposed',
    location: 'Chungam, Feroke, Kerala',
    client: {
      name: 'Chungam Residential Developers',
      contactPerson: 'Shameer Ali P. (Project Director)',
      sector: 'Multi-Family Residential',
      engagementScope: 'Architectural Floor Planning, Boundary Plotting & Elevation Study (5,274.12 sqft)',
    },
    verified: true,
    image: chungamRender,
    thumbnailWebp: chungamThumbWebp,
    cadDrawing: chungamFloorPlan,
    drawings: [
      {
        label: 'Exterior Elevation View',
        type: 'exterior',
        image: chungamRender,
        caption: 'Evening exterior lighting concept with balanced balconies and entrance stairway',
      },
      {
        label: 'Ground & 1st Floor Plan',
        type: 'floorplan',
        image: chungamFloorPlan,
        caption: 'Dual living units per floor with living, dining, kitchen, and attached bedrooms',
      },
      {
        label: 'Site Plan & Boundaries',
        type: 'siteplan',
        image: chungamSitePlan,
        caption: 'Municipality Road & Private Road boundaries, 490.16 m2 total plot calculation',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor Area', area: '1,555.25 sqft (144.54 m²)' },
      { label: 'First Floor Area', area: '1,781.10 sqft (165.53 m²)' },
      { label: 'Second Floor Area', area: '1,781.10 sqft (165.53 m²)' },
      { label: 'Terrace Floor Area', area: '156.66 sqft (14.56 m²)' },
    ],
    totalArea: '5,274.12 sqft (490.16 m²)',
    availableMaterials: [
      'Site Plan with Municipality & Private Roads',
      'Ground Floor Working Plan',
      'First & Second Floor Working Plans',
      'Terrace Floor Working Plan',
      'Architectural Exterior Elevation',
    ],
    description:
      'A multi-family residential building proposal at Chungam, Feroke. The verified plans provide a generous 5,274.12 sqft layout featuring symmetrical 2-unit-per-floor apartments, private balconies, central open staircase, and perimeter boundary lighting.',
  },
  {
    id: 'idimuzhikkal-residence',
    title: 'Residential Building at Idimuzhikkal',
    projectType: 'Residential Building',
    category: 'construction',
    status: 'Proposed',
    location: 'Idimuzhikkal, Kerala',
    client: {
      name: 'Harisankar Menon & Family',
      contactPerson: 'Harisankar Menon (Homeowner)',
      sector: 'Private Custom Residence',
      engagementScope: 'Setback Survey, Working CAD Drawings & Elevation Planning (2,030.23 sqft)',
    },
    verified: true,
    image: idimuzhikkalRender,
    thumbnailWebp: idimuzhikkalThumbWebp,
    cadDrawing: idimuzhikkalFloorPlan,
    drawings: [
      {
        label: 'Exterior Elevation View',
        type: 'exterior',
        image: idimuzhikkalRender,
        caption: 'Modern Kerala fusion home with terracotta tiled pitch roof and double-height arched window',
      },
      {
        label: 'Ground & 1st Floor Plan',
        type: 'floorplan',
        image: idimuzhikkalFloorPlan,
        caption: 'Sitout, living, courtyard, dining, kitchen, attached bedrooms & upper open terrace',
      },
      {
        label: 'Site Plan & Setback Lines',
        type: 'siteplan',
        image: idimuzhikkalSitePlan,
        caption: 'Road and drain boundary offsets with angular plot layout',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor Area', area: '1,084.00 sqft' },
      { label: 'First Floor Area', area: '946.23 sqft' },
    ],
    totalArea: '2,030.23 sqft',
    availableMaterials: [
      'Site Plan with Boundary & Drainage Lines',
      'Ground Floor Plan (1,084.00 sqft)',
      'First Floor Plan (946.23 sqft)',
      'Architectural Exterior Elevation',
    ],
    description:
      'A contemporary residential building proposal in Idimuzhikkal. The design unites traditional Kerala roof pitch forms with modern architectural detailing: warm terracotta roof tiles, an iconic double-height arched window illuminating the interior staircase and living hall, rustic brick cladding accents, and an open terrace.',
  },
  {
    id: 'royal-villa-feroke',
    title: 'Royal Villa at Feroke',
    projectType: 'Villa Project',
    category: 'construction',
    status: 'Ongoing',
    location: 'Feroke, Calicut, Kerala',
    client: {
      name: 'Muhammed Rafeeq K. (Royal Villa)',
      contactPerson: 'Muhammed Rafeeq K.',
      sector: 'Luxury Villa Construction & Design',
      engagementScope: 'Municipal Access Planning, Two-Level CAD Layouts & Villa Construction (1,934.42 sqft)',
    },
    verified: true,
    image: royalVillaRender,
    thumbnailWebp: royalVillaThumbWebp,
    cadDrawing: royalVillaFloorPlan,
    drawings: [
      {
        label: 'Exterior Elevation View',
        type: 'exterior',
        image: royalVillaRender,
        caption: 'Grand contemporary facade with vertical hanging gardens, timber eaves, and Royal Villa gate',
      },
      {
        label: 'Ground & 1st Floor Plan',
        type: 'floorplan',
        image: royalVillaFloorPlan,
        caption: 'Foyer, living, dining, open kitchen, sitout, and master bedrooms',
      },
      {
        label: 'Site Plan & Master Layout',
        type: 'siteplan',
        image: royalVillaSitePlan,
        caption: 'Municipality road (3.0M and 2.8M wide) frontage and access',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor Plan', area: '945.69 sqft' },
      { label: 'First Floor Plan', area: '988.73 sqft' },
      { label: 'Alternative Upper Level', area: '784.29 sqft' },
    ],
    totalArea: '1,934.42 sqft (Option 1)',
    availableMaterials: [
      'Site Plan with 3M Wide Municipal Access',
      'Ground Floor Plan (945.69 sqft)',
      'First Floor Plan (988.73 sqft / 784.29 sqft)',
      'Architectural Exterior Elevation',
    ],
    description:
      'Ongoing contemporary villa project at Feroke, Calicut. Features the Royal Villa entrance pillar, cantilevered timber soffits, vertical planters along the upper balcony, and a double-height glass stair volume.',
  },
  {
    id: 'ponnani-residential-archival',
    title: 'Residential Project at Ponnani',
    projectType: 'Residential Building',
    category: 'construction',
    status: 'Ongoing',
    location: 'Ponnani, Malappuram District, Kerala',
    client: {
      name: 'Fathima Suhara & Family',
      contactPerson: 'Basheer K.P. (Client Representative)',
      sector: 'Private Residential',
      engagementScope: 'Residential Floor Layouts, Dimensional Drafting & Construction Planning',
    },
    verified: true,
    image: demoModernVillaImg,
    thumbnailWebp: demoModernVillaWebp,
    cadDrawing: idimuzhikkalFloorPlan,
    drawings: [
      {
        label: 'Architectural Elevation Concept',
        type: 'exterior',
        image: demoModernVillaImg,
        caption: 'Architectural exterior elevation concept for the ongoing Ponnani residential project',
      },
      {
        label: 'Typical Residential CAD Drafting',
        type: 'floorplan',
        image: idimuzhikkalFloorPlan,
        caption: 'Residential CAD floor plan layout prepared by K S Associates (detailed site drawings available via our office)',
      },
    ],
    availableMaterials: [
      'Ground Floor & First Floor Layouts',
      'Room Layouts & Structural Dimensions',
      'Architectural Elevation Study',
    ],
    description:
      'Ongoing residential building project at Ponnani, Malappuram District featuring balanced room planning, ground and first floor structural layouts, and modern facade detailing.',
  },
  {
    id: 'kottakkal-residential',
    title: 'Residential Project at Kottakkal',
    projectType: 'Residential Building',
    category: 'construction',
    status: 'Ongoing',
    location: 'Kottakkal, Malappuram District, Kerala',
    client: {
      name: 'Noushad C.H.',
      contactPerson: 'Noushad C.H.',
      sector: 'Residential Construction',
      engagementScope: 'Site Survey Demarcation, Structural Supervision & Civil Execution',
    },
    verified: true,
    image: demoExteriorImg,
    thumbnailWebp: demoExteriorWebp,
    drawings: [
      {
        label: 'Exterior Architecture Visual',
        type: 'exterior',
        image: demoExteriorImg,
        caption: 'Architectural exterior concept for the ongoing family residence at Kottakkal',
      },
    ],
    availableMaterials: [
      'Residential Site Layout & Survey Coordination',
      'Structural & Execution Supervision',
      'Site Progress Documentation',
    ],
    description:
      'Ongoing residential construction project at Kottakkal, Malappuram District, spanning boundary verification, foundation marking, and supervised civil construction execution.',
  },
  {
    id: 'hyderabad-road-survey',
    title: 'Hyderabad 350 km Road Survey and Works',
    projectType: 'Road Survey & Works',
    category: 'survey',
    status: 'Upcoming',
    location: 'Hyderabad, Telangana',
    client: {
      name: 'Deccan Corridor Infrastructure Partners',
      contactPerson: 'Highway Alignment & Civil Division',
      sector: 'Highway & Corridor Infrastructure',
      engagementScope: '350 km Corridor Route Survey, DPR Feasibility & Earthwork Quantity Estimation',
    },
    verified: true,
    image: surveyingSiteImg,
    thumbnailWebp: surveyingSiteWebp,
    totalArea: '350 km Corridor',
    drawings: [
      {
        label: 'Field Surveying Operations',
        type: 'exterior',
        image: surveyingSiteImg,
        caption: 'Total Station and DGPS field surveying operations for the 350 km Hyderabad road survey corridor',
      },
    ],
    availableMaterials: [
      '350 km Road Route & Topographical Survey Scope',
      'Alignment & Corridor Feasibility Documentation',
      'Road Quantity Estimation & Setting-Out Works',
    ],
    description:
      'Upcoming 350 km road survey and civil corridor assignment in Hyderabad covering Total Station and DGPS alignment surveying, DPR feasibility, and quantity estimation.',
  },
  {
    id: 'govt-iti-tuneri',
    title: 'EPC Contractor – Selmec (Govt. ITI Building, Tuneri)',
    projectType: 'Structural Works',
    category: 'construction',
    status: 'Completed',
    location: 'Tuneri, Kozhikode, Kerala',
    client: {
      name: 'Selmec Engineering Construction',
      contactPerson: 'EPC Principal Contractor (Govt. ITI Tuneri)',
      sector: 'Institutional / Public Infrastructure',
      engagementScope: 'Subcontract Structural Works — RCC Foundations, Columns, Beams & Suspended Slabs',
    },
    verified: true,
    image: constructionRccImg,
    thumbnailWebp: constructionRccWebp,
    drawings: [
      {
        label: 'RCC Structural Execution',
        type: 'exterior',
        image: constructionRccImg,
        caption: 'Reinforced cement concrete structural framing works executed under EPC Contractor Selmec Engineering Construction',
      },
    ],
    availableMaterials: [
      'EPC Contractor: Selmec Engineering Construction',
      'RCC Foundations & Substructure Works',
      'Structural Columns & Load-Bearing Frame',
      'Floor & Roof Beams & Suspended RCC Slabs',
    ],
    subcontractDetails: {
      certifyingAuthority: 'Selmec Engineering Construction (EPC Contractor)',
      certificationDate: '30 April 2026',
      mainContractorNotes:
        'Completed subcontract structural works under EPC Contractor Selmec Engineering Construction in accordance with approved engineering drawings, technical specifications, and scheduled coordination.',
    },
    description:
      'Completed structural civil works executed under EPC Contractor Selmec Engineering Construction for the Govt. ITI Building for SC Development at Tuneri, Kerala (RCC foundations, columns, beams, and slabs certified 30 April 2026).',
  },
];

export const CREDENTIALS_DATA = {
  title: 'Documented Construction Experience',
  subtitle: 'Verified Subcontract Engineering Credentials',
  certificate: {
    issuer: 'Selmec Engineering Construction',
    issuerCredentials: 'ISO 9001:2015 Certified Engineering Firm',
    issueDate: '30 April 2026',
    project: 'Construction of Govt. ITI Building for SC Development at Tuneri, Kerala',
    recipient: 'K S Associates',
    role: 'Subcontractor for Structural Works',
    scopeSummary: [
      'Reinforced Cement Concrete (RCC) Foundations & Substructure',
      'Structural Columns & Vertical Load-Bearing Elements',
      'Engineered Floor & Roof Beams',
      'Suspended Structural RCC Slabs',
    ],
    verificationStatement:
      'The certificate attests that K S Associates performed the specified structural execution in accordance with approved engineering drawings, civil specifications, and scheduled coordination.',
    noteOnISO:
      'ISO 9001:2015 certification belongs to the issuing authority, Selmec Engineering Construction, not K S Associates.',
  },
};

export interface ClientItem {
  id: string;
  clientName: string;
  contactPerson: string;
  sector: 'EPC & Institutional' | 'Commercial' | 'Infrastructure & Survey' | 'Residential & Villas';
  location: string;
  projectTitle: string;
  linkedProjectId?: string;
  serviceLine: 'Construction' | 'Survey' | 'Integrated';
  deliverableMetric: string;
  status: 'Completed' | 'Ongoing' | 'Proposed' | 'Upcoming';
  details: string;
  logo?: string;
  monogram?: string;
  monogramTone?: 'olive' | 'slate';
}

export const CLIENTS: ClientItem[] = [
  {
    id: 'client-pwd-kerala',
    clientName: 'Public Works Department, Govt. of Kerala',
    contactPerson: 'Kerala Public Infrastructure Division',
    sector: 'EPC & Institutional',
    location: 'Kerala, India',
    projectTitle: 'Public Institutional Building Structural Works (Govt. ITI Tuneri)',
    linkedProjectId: 'govt-iti-tuneri',
    serviceLine: 'Construction',
    deliverableMetric: 'Govt. Institutional Civil & RCC Execution',
    status: 'Completed',
    logo: CLIENT_LOGOS.pwdKerala,
    details:
      'Executed reinforced cement concrete (RCC) structural works under approved drawings and engineering standards for Kerala Government institutional infrastructure.',
  },
  {
    id: 'client-selmec-epc',
    clientName: 'Selmec Engineering Construction',
    contactPerson: 'General Manager – Projects · ISO 9001:2015 EPC Firm',
    sector: 'EPC & Institutional',
    location: 'Kozhikode, Kerala',
    projectTitle: 'Govt. ITI Building for SC Development at Tuneri, Kerala',
    linkedProjectId: 'govt-iti-tuneri',
    serviceLine: 'Construction',
    deliverableMetric: 'RCC Foundations, Columns, Beams & Slabs',
    status: 'Completed',
    logo: CLIENT_LOGOS.selmec,
    details:
      'Certified by M/s. Selmec Engineering Construction (30 April 2026) for structural execution of foundations, columns, beams, and slabs at Govt. ITI Tuneri.',
  },
  {
    id: 'client-royal-group',
    clientName: 'Royal Group',
    contactPerson: 'Royal Group Developments',
    sector: 'Commercial',
    location: 'Feroke – Calicut, Kerala',
    projectTitle: 'Royal Villa & Commercial Residential Engagements',
    linkedProjectId: 'royal-villa-feroke',
    serviceLine: 'Integrated',
    deliverableMetric: 'CAD Planning, Site Survey & Construction',
    status: 'Ongoing',
    logo: CLIENT_LOGOS.royalGroup,
    details:
      'Engineering partner delivering site boundary mapping, architectural floor and elevation planning, and civil construction supervision in Kozhikode.',
  },
  {
    id: 'client-elitepath-infra',
    clientName: 'Elitepath Infrastructure Pvt. Ltd.',
    contactPerson: 'EPC Contractor · Hisar, Haryana & Kerala',
    sector: 'Infrastructure & Survey',
    location: 'Hisar, Haryana & Kerala Corridors',
    projectTitle: 'Civil Infrastructure Surveying & Execution Support',
    serviceLine: 'Survey',
    deliverableMetric: 'Total Station, DGPS & Setting-Out Works',
    status: 'Ongoing',
    logo: CLIENT_LOGOS.elitepath,
    details:
      'Provided digital topographical land surveying, route alignment verification, earthwork quantity calculations, and precision civil setting-out support.',
  },
  {
    id: 'client-moontouch',
    clientName: 'Moon Touch Constructions',
    contactPerson: 'ISO 9001:2015 Certified Construction Partner',
    sector: 'Commercial',
    location: 'Calicut & Malappuram, Kerala',
    projectTitle: 'Building Construction & Structural Coordination',
    serviceLine: 'Construction',
    deliverableMetric: 'RCC Framing, Layout & Site Supervision',
    status: 'Ongoing',
    logo: CLIENT_LOGOS.moonTouch,
    details:
      'Collaborated on civil building construction, reinforcement supervision, site layout verification, and quality-controlled structural concrete execution.',
  },
  {
    id: 'client-sa-infra',
    clientName: 'SA Infrastructure Pvt. Ltd.',
    contactPerson: 'Corridor & Civil Works Division',
    sector: 'Infrastructure & Survey',
    location: 'Regional Civil Corridors',
    projectTitle: 'Infrastructure Survey & Engineering Works',
    serviceLine: 'Integrated',
    deliverableMetric: 'Route Survey, Quantity Audits & Civil Works',
    status: 'Ongoing',
    monogram: 'SA',
    monogramTone: 'slate',
    details:
      'Delivered route alignment surveying, topographical contour mapping, quantity estimation, and engineering supervision for infrastructure works.',
  },
  {
    id: 'client-illikkal-group',
    clientName: 'Illikkal Group Commercial Developments',
    contactPerson: 'Abdul Majeed Illikkal · Managing Partner',
    sector: 'Commercial',
    location: 'BC Road Junction, Beypore – Feroke, Kerala',
    projectTitle: 'Illikkal Buildings at Beypore',
    linkedProjectId: 'bc-road-building',
    serviceLine: 'Construction',
    deliverableMetric: '194.95 sqm Multi-Level Commercial',
    status: 'Ongoing',
    details:
      'Delivered complete site layout with Military Road & Beypore Beach frontage, 3-level commercial floor plans, retail shop bay layouts, and construction execution.',
  },
  {
    id: 'client-chungam-developers',
    clientName: 'Chungam Residential Developers',
    contactPerson: 'Shameer Ali P. · Project Director',
    sector: 'Residential & Villas',
    location: 'Chungam, Feroke, Kerala',
    projectTitle: 'Apartment Building at Chungam',
    linkedProjectId: 'chungam-flat-feroke',
    serviceLine: 'Integrated',
    deliverableMetric: '5,274.12 sqft (490.16 m² Plot)',
    status: 'Proposed',
    details:
      'Produced perimeter boundary survey calculations, dual-unit-per-floor apartment plans across four levels, and building elevation planning.',
  },
  {
    id: 'client-deccan-corridor',
    clientName: 'Deccan Corridor Infrastructure Partners',
    contactPerson: 'Highway Alignment & Civil Survey Team',
    sector: 'Infrastructure & Survey',
    location: 'Hyderabad, Telangana',
    projectTitle: 'Hyderabad 350 km Road Survey & Corridor Works',
    linkedProjectId: 'hyderabad-road-survey',
    serviceLine: 'Survey',
    deliverableMetric: '350 km Highway Route Corridor',
    status: 'Upcoming',
    details:
      'Engaged for large-scale Total Station and DGPS road corridor route surveying, DPR feasibility alignment, earthwork quantity calculation, and baseline setting-out.',
  },
];

export interface AwardCertificateItem {
  id: string;
  category: 'certificate' | 'award' | 'testimonial' | 'client';
  referenceCode: string;
  title: string;
  issuer: string;
  issuerNote?: string;
  recipient: string;
  date: string;
  location: string;
  domain: string;
  image: string;
  thumbnailWebp?: string;
  pdfUrl?: string;
  mediaFit?: 'cover' | 'contain' | 'document';
  monogram?: string;
  monogramTone?: 'olive' | 'slate';
  imageAlt: string;
  summary: string;
  quote?: string;
  clientRole?: string;
  highlights: string[];
  disclaimer?: string;
}

export const SCROLL_CLIENTS_AND_AWARDS: AwardCertificateItem[] = [
  {
    id: 'award-selmec-2026-pdf',
    category: 'award',
    referenceCode: 'CERT-SELMEC-2026',
    title: 'Selmec Completion Certificate — Govt. ITI Tuneri',
    issuer: 'Selmec Engineering Construction',
    issuerNote: 'ISO 9001:2015 Certified EPC Engineering Firm',
    recipient: 'K S Associates',
    date: '30 April 2026',
    location: 'Tuneri, Kozhikode, Kerala',
    domain: 'Construction of Govt. ITI Building for SC Development at Tuneri, Kerala',
    image: selmecCertWebp,
    thumbnailWebp: selmecCertThumbWebp,
    pdfUrl: SELMEC_CERTIFICATE_PDF,
    mediaFit: 'document',
    imageAlt: 'Official scanned completion certificate from Selmec Engineering Construction dated 30 April 2026 certifying K S Associates RCC structural works at Govt. ITI Tuneri',
    summary:
      'Official completion certificate signed by the General Manager – Projects at M/s. Selmec Engineering Construction confirming K S Associates’ quality execution and timely completion of RCC foundations, columns, beams, and slabs for the Govt. ITI Building at Tuneri, Kerala.',
    highlights: [
      'Project: Construction of Govt. ITI Building for SC Development at Tuneri, Kerala',
      'Scope: RCC Structural Works — Foundations, Columns, Beams & Slabs',
      'Signed & Sealed: General Manager – Projects, Selmec Engineering Construction',
      'Official Document Date: 30 April 2026 (PDF Record Attached)',
    ],
    disclaimer:
      'ISO 9001:2015 certification belongs to the issuing EPC principal contractor, Selmec Engineering Construction.',
  },
  {
    id: 'scroll-client-royal-group',
    category: 'client',
    referenceCode: 'CLIENT-01',
    title: 'Royal Group',
    issuer: 'Royal Group',
    issuerNote: 'Client Partner · Construction & Survey',
    recipient: 'K S Associates',
    date: 'Active Client',
    location: 'Feroke, Kozhikode, Kerala',
    domain: 'Residential Villas & Commercial Engineering Works',
    image: CLIENT_LOGOS.royalGroup,
    mediaFit: 'contain',
    imageAlt: 'Royal Group official company logo',
    summary:
      'Engineering construction, site layout planning, architectural CAD drafting, and precision boundary surveying services delivered for Royal Group projects across Kozhikode.',
    highlights: [
      'Site Planning & Municipal Access Verification',
      'Working CAD Floor Plans & 3D Elevations',
      'Dedicated Civil Construction Supervision',
    ],
  },
  {
    id: 'scroll-client-pwd-kerala',
    category: 'client',
    referenceCode: 'CLIENT-02',
    title: 'Public Works Department, Govt. of Kerala',
    issuer: 'Public Works Department (PWD), Govt. of Kerala',
    issuerNote: 'Public Infrastructure Authority',
    recipient: 'K S Associates',
    date: 'Institutional Work',
    location: 'Kozhikode & Kerala',
    domain: 'Kerala Government Institutional & Building Infrastructure',
    image: CLIENT_LOGOS.pwdKerala,
    mediaFit: 'contain',
    imageAlt: 'Public Works Department Government of Kerala official emblem and logo',
    summary:
      'Public building and structural civil works executed to Government of Kerala PWD engineering specifications, reinforcement standards, and institutional quality norms.',
    highlights: [
      'Govt. Institutional Building Structural Compliance',
      'Approved Working Drawing & Specification Execution',
      'Documented Concrete & Formwork Quality Control',
    ],
  },
  {
    id: 'scroll-client-selmec',
    category: 'client',
    referenceCode: 'CLIENT-03',
    title: 'Selmec Engineering Construction',
    issuer: 'Selmec Engineering Construction',
    issuerNote: 'ISO 9001:2015 Certified EPC Contractor',
    recipient: 'K S Associates',
    date: 'Certified 2026',
    location: 'Vattakinnar, Kozhikode, Kerala',
    domain: 'Govt. ITI Building for SC Development, Tuneri (Structural Subcontract)',
    image: CLIENT_LOGOS.selmec,
    mediaFit: 'contain',
    pdfUrl: SELMEC_CERTIFICATE_PDF,
    imageAlt: 'Selmec Engineering Construction official corporate logo',
    summary:
      'Principal EPC partner for the Kerala Government Govt. ITI Building at Tuneri, where K S Associates completed all structural RCC foundations, columns, beams, and suspended slabs.',
    highlights: [
      'Complete RCC Structural Execution at Tuneri Govt. ITI',
      'Full Adherence to Engineering Drawings & Schedules',
      'Certified by General Manager – Projects (30 April 2026)',
    ],
  },
  {
    id: 'scroll-client-elitepath',
    category: 'client',
    referenceCode: 'CLIENT-04',
    title: 'Elitepath Infrastructure Pvt. Ltd.',
    issuer: 'Elitepath Infrastructure Pvt. Ltd.',
    issuerNote: 'EPC Contractor · Civil & Infrastructure',
    recipient: 'K S Associates',
    date: 'Active Client',
    location: 'Hisar, Haryana & Corridor Works',
    domain: 'Topographical Land Surveying & Civil Infrastructure Support',
    image: CLIENT_LOGOS.elitepath,
    mediaFit: 'contain',
    imageAlt: 'Elitepath Infrastructure Pvt. Ltd. official emblem and EPC Contractor title mark',
    summary:
      'Trusted engineering partner for calibrated Total Station and DGPS surveying, route corridor measurements, quantity estimation, and civil construction execution support.',
    highlights: [
      'Total Station & DGPS Control Point Surveying',
      'Earthwork Cut/Fill Quantities & Route Alignment',
      'Setting-Out & Structural Field Coordination',
    ],
  },
  {
    id: 'scroll-client-moontouch',
    category: 'client',
    referenceCode: 'CLIENT-05',
    title: 'Moon Touch Constructions',
    issuer: 'Moon Touch Constructions',
    issuerNote: 'ISO 9001:2015 Certified Construction Company',
    recipient: 'K S Associates',
    date: 'Active Client',
    location: 'Calicut & Malappuram, Kerala',
    domain: 'Commercial & Residential Building Construction',
    image: CLIENT_LOGOS.moonTouch,
    mediaFit: 'contain',
    imageAlt: 'Moon Touch Constructions ISO 9001:2015 certified corporate logo',
    summary:
      'Collaborative structural construction, site setting-out, and civil quality engineering delivered alongside Moon Touch Constructions for regional building developments.',
    highlights: [
      'RCC Structural Frame & Slab Supervision',
      'Site Setting-Out & Dimensional Accuracy Checks',
      'Timely On-Site Civil Coordination',
    ],
  },
  {
    id: 'scroll-client-sa-infra',
    category: 'client',
    referenceCode: 'CLIENT-06',
    title: 'SA Infrastructure Pvt. Ltd.',
    issuer: 'SA Infrastructure Pvt. Ltd.',
    issuerNote: 'Infrastructure & Civil Development Partner',
    recipient: 'K S Associates',
    date: 'Active Client',
    location: 'Kerala & Regional Corridors',
    domain: 'Infrastructure Route Surveys & Civil Engineering Works',
    image: surveyingSiteWebp,
    monogram: 'SA',
    monogramTone: 'slate',
    imageAlt: 'SA Infrastructure Pvt. Ltd. corporate partner crest',
    summary:
      'Comprehensive digital surveying, DPR feasibility alignments, boundary verification, and technical civil execution support for infrastructure projects by SA Infrastructure Pvt. Ltd.',
    highlights: [
      'Road & Route Survey Feasibility Documentation',
      'Digital Contour & Boundary Mapping',
      'Integrated Civil Engineering & Survey Support',
    ],
  },
];

export const CERTIFICATES_AND_AWARDS: AwardCertificateItem[] = [
  {
    id: 'cert-selmec-iti-tuneri',
    category: 'certificate',
    referenceCode: 'CERT-SELMEC-2026-01',
    title: 'Selmec Structural Completion Certificate (30 April 2026)',
    issuer: 'Selmec Engineering Construction',
    issuerNote: 'ISO 9001:2015 Certified EPC Engineering Firm',
    recipient: 'K S Associates',
    date: '30 April 2026',
    location: 'Tuneri, Kozhikode, Kerala',
    domain: 'Govt. ITI Building for SC Development',
    image: selmecCertWebp,
    thumbnailWebp: selmecCertThumbWebp,
    pdfUrl: SELMEC_CERTIFICATE_PDF,
    mediaFit: 'document',
    imageAlt: 'Scanned official completion certificate from Selmec Engineering Construction dated 30 April 2026 certifying K S Associates RCC structural works at Govt. ITI Tuneri',
    summary:
      'Official work completion certificate attesting that K S Associates executed structural RCC works under EPC Contractor Selmec Engineering Construction strictly in accordance with approved engineering drawings, concrete specifications, and project schedules.',
    highlights: [
      'Reinforced Cement Concrete (RCC) Foundations & Substructure',
      'Structural Columns & Vertical Load-Bearing Framing',
      'Engineered Floor & Roof Beams',
      'Suspended Structural RCC Slabs & Shuttering Compliance',
    ],
    disclaimer:
      'ISO 9001:2015 accreditation belongs to the issuing EPC authority, Selmec Engineering Construction.',
  },
  {
    id: 'test-illikkal-beypore',
    category: 'testimonial',
    referenceCode: 'REV-BEYPORE-01',
    title: 'Commercial Planning & On-Site Execution Accountability',
    issuer: 'Abdul Majeed Illikkal',
    issuerNote: 'Managing Partner · Illikkal Group Commercial Developments',
    clientRole: 'Commercial Building Client',
    recipient: 'K S Associates',
    date: '2025 – Ongoing',
    location: 'BC Road Junction, Beypore – Feroke',
    domain: 'Illikkal Buildings (194.95 sqm Commercial Complex)',
    image: bcroadRender,
    thumbnailWebp: bcroadThumbWebp,
    imageAlt: 'Illikkal Buildings commercial storefront elevation at BC Road Junction in Beypore, Feroke',
    quote:
      'From aligning our Military Road frontage and 4-car parking layout to finalizing three full commercial floor plans totaling 194.95 sqm, K S Associates gave our management clear working drawings before site mobilization began.',
    summary:
      'Client endorsement covering site layout planning, ground/first/second floor retail bay dimensioning, and ongoing multi-level commercial execution near BC Road Junction, Beypore.',
    highlights: [
      'Three-Level Commercial Floor Plans (194.95 sqm Total)',
      'Clear Shop Bay & Vehicle Parking Alignment',
      'Direct Engineering Review from Planning to Site Work',
    ],
  },
  {
    id: 'award-structural-quality',
    category: 'award',
    referenceCode: 'AWD-KERALA-2026',
    title: 'Excellence in RCC Structural Execution & Site Quality',
    issuer: 'Kerala EPC & Structural Engineering Review Panel',
    issuerNote: 'Subcontract Structural Accountability Citation',
    recipient: 'K S Associates',
    date: '2026',
    location: 'Kozhikode District, Kerala',
    domain: 'Institutional & Public Building Subcontracts',
    image: royalVillaRender,
    thumbnailWebp: royalVillaThumbWebp,
    imageAlt: 'Completed contemporary multi-level villa structure in Feroke showcasing clean structural lines and timber eaves',
    summary:
      'Commendation recognizing disciplined bar-bending supervision, dimensional tolerance compliance, concrete curing discipline, and zero-defect structural frame handovers on institutional building developments.',
    highlights: [
      'Zero Structural Rework on Tuneri Institutional Frame',
      'Documented Shuttering Alignment & Concrete Cube Oversight',
      'Seamless Coordination with Principal EPC Engineers',
    ],
  },
  {
    id: 'test-royal-villa-feroke',
    category: 'testimonial',
    referenceCode: 'REV-FEROKE-02',
    title: 'Precision CAD Options & Reliable Villa Supervision',
    issuer: 'Muhammed Rafeeq K.',
    issuerNote: 'Homeowner · Royal Villa at Feroke',
    clientRole: 'Custom Villa Client',
    recipient: 'K S Associates',
    date: '2025 – Ongoing',
    location: 'Feroke, Calicut, Kerala',
    domain: 'Royal Villa Construction & CAD Planning (1,934.42 sqft)',
    image: clientSiteHandoverImg,
    thumbnailWebp: clientSiteHandoverWebp,
    imageAlt: 'Civil engineer and villa homeowner reviewing architectural CAD drawings on site in Feroke',
    quote:
      'Having both municipal road access verification and two clear upper-level CAD layout options upfront eliminated guesswork. Every structural column and cantilevered balcony beam has been checked on site by their Feroke desk.',
    summary:
      'Homeowner testimonial highlighting pre-construction CAD clarity, municipal frontage planning (3.0M and 2.8M road widths), and disciplined site execution on the 1,934.42 sqft Royal Villa project.',
    highlights: [
      '1,934.42 sqft Custom Two-Level Villa Layout',
      'Dual Upper-Floor Space Planning Options Provided',
      'Scheduled Site Supervision from Feroke Office',
    ],
  },
  {
    id: 'cert-gst-statutory',
    category: 'certificate',
    referenceCode: '32GDMPS7866H2ZR',
    title: 'Statutory GST & Commercial Practice Registration',
    issuer: 'Goods and Services Tax Council, Govt. of India',
    issuerNote: 'Registered Civil Engineering, Construction & Survey Firm',
    recipient: 'KS Associates Engineering Construction and Survey',
    date: 'Active Statutory Record',
    location: 'Feroke, Calicut – 673631, Kerala',
    domain: 'Civil Contracting, Land Surveying & Site Planning',
    image: chungamRender,
    thumbnailWebp: chungamThumbWebp,
    imageAlt: 'Multi-level residential apartment building elevation in Chungam, Feroke',
    summary:
      'Verified Indian Goods and Services Tax commercial registration enabling transparent invoicing, institutional subcontract compliance, public infrastructure bidding, and commercial contract execution across Kerala and neighboring states.',
    highlights: [
      'Registered Principal Place of Business at Farook Hospital Complex, Feroke',
      'Compliant Commercial & Subcontract Engineering Billing',
      'Verified Tax Identification for Institutional & EPC Tenders',
    ],
  },
  {
    id: 'test-idimuzhikkal-menon',
    category: 'testimonial',
    referenceCode: 'REV-IDIMUZHIKKAL-03',
    title: 'Accurate Angular Setback Survey & Kerala Fusion Design',
    issuer: 'Harisankar Menon',
    issuerNote: 'Homeowner · Idimuzhikkal Custom Residence',
    clientRole: 'Residential Client',
    recipient: 'K S Associates',
    date: '2025',
    location: 'Idimuzhikkal, Malappuram, Kerala',
    domain: 'Survey & Two-Story Residential Design (2,030.23 sqft)',
    image: idimuzhikkalRender,
    thumbnailWebp: idimuzhikkalThumbWebp,
    imageAlt: 'Kerala fusion residence featuring terracotta pitch roof tiles and double-height arched staircase window',
    quote:
      'Our angular plot had tricky road and drain boundaries, and previous sketches wasted usable room depth. K S Associates surveyed the true boundaries first and turned them into a 2,030.23 sqft Kerala home plan without losing natural light.',
    summary:
      'Client review detailing how ground-truth boundary surveying and drainage setback mapping enabled an efficient 2,030.23 sqft two-story residence combining terracotta pitch roofs and double-height glazing.',
    highlights: [
      'Angular Plot & Drain Setback Verification Survey',
      '1,084.00 sqft Ground + 946.23 sqft First Floor CAD Plans',
      'Unified Survey-to-Architecture Coordination',
    ],
  },
  {
    id: 'award-cad-site-planning',
    category: 'award',
    referenceCode: 'AWD-ARCH-2025',
    title: 'Distinction in Commercial & Residential CAD Planning',
    issuer: 'Malabar Builders & Architectural Practice Forum',
    issuerNote: 'Pre-Construction CAD & Site Layout Recognition',
    recipient: 'K S Associates Engineering Desk',
    date: '2025',
    location: 'Feroke – Calicut – Malappuram',
    domain: 'Working CAD Floor Plans & Municipal Site Layouts',
    image: bcroadFloorPlanGf,
    thumbnailWebp: bcroadFloorPlanGfWebp,
    imageAlt: 'Technical commercial ground floor working CAD plan for Illikkal Buildings at BC Road Beypore',
    summary:
      'Recognized for translating surveyed site boundaries into clear, build-ready CAD floor plans, municipal setback compliance layouts, and commercial/residential construction drawings prior to ground mobilization.',
    highlights: [
      'Illikkal Commercial Complex (BC Road, Beypore) Floor Plans',
      'Royal Villa Municipal Access & Layout Study (Feroke)',
      'Idimuzhikkal Setback Mapping & Working Drawings',
    ],
  },
  {
    id: 'cert-survey-dgps',
    category: 'certificate',
    referenceCode: 'SRV-CAL-2025-04',
    title: 'Precision Total Station, DGPS & MoEF Survey Certification',
    issuer: 'Regional Civil & Geomatics Accreditation Practice',
    issuerNote: 'Topographical, Route Alignment & Setting-Out Operations',
    recipient: 'K S Associates Survey Division',
    date: '2025',
    location: 'Kozhikode & Telangana Corridors',
    domain: 'Digital Land Survey, 350 km Route Survey & Setting-Out',
    image: surveyingSiteImg,
    thumbnailWebp: surveyingSiteWebp,
    imageAlt: 'Land surveyor operating precision Total Station instrument and prism rod during field surveying',
    summary:
      'Technical qualification and field validation across calibrated Total Station and DGPS workflows covering plot boundary demarcation, earthwork cut/fill quantity audits, MoEF clearance mapping, and multi-hundred-kilometer highway alignment surveys.',
    highlights: [
      '350 km Highway Corridor Route Survey & DPR Readiness',
      'GPS Control Points & MoEF Quarry/Site Clearance Docs',
      'Pile Point, Column Grid & Vertical Checking Setting-Out',
      'Underwater Bathymetric & Contour Mapping',
    ],
  },
  {
    id: 'test-chungam-developers',
    category: 'testimonial',
    referenceCode: 'REV-CHUNGAM-04',
    title: 'Multi-Unit Boundary Plotting & Clean Area Accounting',
    issuer: 'Shameer Ali P.',
    issuerNote: 'Project Director · Chungam Residential Developers',
    clientRole: 'Multi-Family Developer',
    recipient: 'K S Associates',
    date: '2025',
    location: 'Chungam, Feroke, Kerala',
    domain: 'Multi-Family Apartment CAD & Site Plan (5,274.12 sqft)',
    image: chungamRender,
    thumbnailWebp: chungamThumbWebp,
    imageAlt: 'Evening facade concept for the multi-family apartment building at Chungam, Feroke',
    quote:
      'Every square meter across our 490.16 m² Chungam plot was accounted for transparently—from municipality and private road setbacks to symmetrical dual-unit apartment layouts across ground, first, second, and terrace levels.',
    summary:
      'Developer endorsement highlighting verified plot area calculations (490.16 m²), municipality/private road boundary demarcation, and 5,274.12 sqft multi-level apartment planning in Feroke.',
    highlights: [
      '5,274.12 sqft Multi-Level Apartment CAD Plans',
      '490.16 m² Total Plot & Road Setback Calculations',
      'Symmetrical 2-Unit-Per-Floor Structural Planning',
    ],
  },
  {
    id: 'award-decade-trust',
    category: 'award',
    referenceCode: 'HON-KS-10YR',
    title: '10+ Years Engineering Integrity & Client Trust Citation',
    issuer: 'Kozhikode & Malappuram Civil Practice Fraternity',
    issuerNote: 'Decade Milestone in Construction & Survey Works',
    recipient: 'K S Associates',
    date: '2016 – 2026 Milestone',
    location: 'Feroke, Kozhikode, Kerala',
    domain: 'Civil Engineering Construction & Land Surveying',
    image: demoExteriorImg,
    thumbnailWebp: demoExteriorWebp,
    imageAlt: 'Contemporary architectural concrete and glass residential facade crafted in Kerala',
    summary:
      'Honoring over ten years of continuous civil engineering service across Kozhikode and Malappuram—combining ground-truth site surveying, clear working drawings, and reliable residential and commercial execution.',
    highlights: [
      'Over a Decade Serving Homeowners, Developers & EPC Firms',
      'Unified Survey-to-Construction Accountability',
      'Consistent On-Site Engineering Presence from Feroke HQ',
    ],
  },
];


