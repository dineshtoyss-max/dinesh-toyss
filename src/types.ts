export interface ToyItem {
  id: string;
  title: string;
  category: 'Toy Box';
  price: string;
  originalPrice?: string;
  isOnSale?: boolean;
  isSoldOut?: boolean;
  discountPercentage?: string;
  subtitle: string;
  tagline: string;
  ageRange: string;
  stemSubject: string[];
  ngssStandard: string;
  image: string;
  printTimeHours: number;
  filamentGramWeight: number;
  material: string;
  layerHeightMm: number;
  infillPercent: number;
  assemblyPartsCount: number;
  description: string;
  keyFeatures: string[];
  stemLearningGoals: string[];
  assemblyInstructions: string[];
  galleryImages?: string[];
  cadSpecs: {
    dimensions: string;
    clearanceTolerances: string;
    softwareUsed: string;
    recommendedNozzle: string;
  };
}

export interface WorkshopItem {
  id: string;
  title: string;
  category: 'Classroom';
  subtitle: string;
  targetAudience: string;
  duration: string;
  format: 'Hands-on Workshop' | 'Curriculum Unit' | 'PD Seminar' | 'Maker Camp';
  image: string;
  galleryImages?: string[];
  description: string;
  outcomes: string[];
  curriculumModules: {
    session: number;
    title: string;
    topic: string;
  }[];
  requiredMaterials: string[];
  ngssAlignment: string;
  studentProjectsCount: number;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface RDExperiment {
  id: string;
  title: string;
  category: 'R&D Lab';
  subtitle: string;
  experimentType: 'Material Stress Test' | 'Tolerance Matrix' | 'Lattice Infill Geometry' | 'Thermal Flow Analysis';
  image: string;
  date: string;
  status: 'Completed' | 'In Peer Review' | 'Iterating V2';
  abstract: string;
  hypothesis: string;
  findings: string[];
  testParameters: {
    label: string;
    value: string;
  }[];
  specChartData: {
    metric: string;
    plaScore: number;
    petgScore: number;
    tpuScore: number;
  }[];
}

export interface SkillCategory {
  categoryName: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experienceYears: string;
    details: string;
    tools: string[];
  }[];
}

export interface PrintEstimateParams {
  material: 'PLA' | 'PETG' | 'TPU' | 'CF-Nylon';
  layerHeight: number; // 0.12, 0.16, 0.20, 0.28
  infillPercent: number; // 10 to 100
  infillPattern: 'Gyroid' | '3D Honeycomb' | 'Grid' | 'Cubic';
  partVolumeCm3: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'Services';
  badge: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  deliverables: string[];
  image: string;
  galleryImages?: string[];
}

export interface GoodsItem {
  id: string;
  title: string;
  category: 'Goods & Supplies';
  badge: string;
  iconName: string;
  shortDesc: string;
  specifications: string[];
  availability: string;
  price?: string;
  image: string;
  galleryImages?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Projects';
  subtitle: string;
  badge: string;
  image: string;
  galleryImages?: string[];
  description: string;
  highlights: string[];
  toolsUsed: string[];
}

export interface GalleryModalData {
  title: string;
  subtitle?: string;
  images: string[];
  initialIndex?: number;
}

export interface CustomShowcaseItem {
  id: string;
  title: string;
  description: string;
  category: 'Projects' | 'Classroom' | 'The Toy Box' | 'Services';
  badge?: string;
  images: string[];
  createdAt: number;
}

export type SectionFilter = 'All' | 'Projects' | 'The Toy Box' | 'The Classroom' | 'Skills Grid';
