import { ToyItem, WorkshopItem, RDExperiment, SkillCategory, ServiceItem, GoodsItem, ProjectItem } from '../types';

import heroImg from '../assets/images/dinesh_van_de_graaff_1786100021453.jpg';
import gearBotImg from '../assets/images/toybox_gear_bot_1786010025477.jpg';
import puppyStemKitImg from '../assets/images/regenerated_image_1786249137719.png';
import kineticRoverImg from '../assets/images/toybox_kinetic_rover_1786010038576.jpg';
import classroomImg from '../assets/images/classroom_stem_workshop_1786010049682.jpg';
import rdPrinterImg from '../assets/images/rd_printer_experiment_1786010060507.jpg';
import cadDesignImg from '../assets/images/cad_design_service_1786178204721.jpg';
import rapidPrototypingImg from '../assets/images/rapid_prototyping_service_1786178216553.jpg';
import filamentSuppliesImg from '../assets/images/filament_supplies_1786178229753.jpg';

// Dr. A.P.J. Abdul Kalam portrait photo URL
export const KALAM_PORTRAIT_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/A._P._J._Abdul_Kalam_in_2008.jpg/800px-A._P._J._Abdul_Kalam_in_2008.jpg";

export const PERSONAL_BIO = {
  name: "Dinesh Toyss",
  title: "Dinesh Toyss - STEM Toy Maker & Educator",
  degree: "B.Com Graduate, Gujarat University",
  vocationalTraining: "Fitter Course, ITI Saraspur, Ahmedabad",
  cclSelection: "Selected among 250 students for intensive 4-month training at CCL in 2019",
  award: "Awarded by Hon’ble Chief Minister Shri Vijaybhai Rupani for outstanding work",
  joinedCCLYear: "2020",
  currentRole: "STEM Toy Maker & Exhibit Designer at Center for Creative Learning (CCL)",
  coreWork: "Delivering hands-on workshops, designing 3D educational toys using CAD software, and creating large-scale interactive science and math exhibits that inspire teachers and children.",
  introParagraph: "I am a B.Com graduate of Gujarat University and completed my Fitter course from ITI Saraspur, Ahmedabad. In 2019, I was selected from a group of 250 students who attended a CCL workshop for 4 months of advanced training. Following my training, I was honored and awarded by the Hon’ble Chief Minister Shri Vijaybhai Rupani for my work. In 2020, I joined CCL (Center for Creative Learning) as a STEM Toy Maker. My work involves delivering hands-on workshops, building 3D toys using CAD software, and crafting large-scale exhibits on science and math that inspire teachers and children."
};

export const HERO_DATA = {
  headline: "Designing Tools of Discovery & STEM Toys.",
  subheadline: PERSONAL_BIO.introParagraph,
  heroImage: KALAM_PORTRAIT_URL,
  stats: [
    { label: "Selected Out Of", value: "250 Students" },
    { label: "Joined CCL", value: "2020" },
    { label: "Interactive Exhibits", value: "50+" },
    { label: "Students & Teachers Reached", value: "5,000+" },
  ],
  labStatus: {
    printersActive: 3,
    currentPrint: "CCL Kinetic Math Model (0.16mm PETG)",
    filamentLoaded: "Safety Orange PETG-CF",
    bedTemperature: "70°C",
    nozzleTemperature: "245°C",
  }
};

export const TOY_ITEMS: ToyItem[] = [
  {
    id: "rc-car-24-scale",
    title: "1:24 Scale Multi-Directional Rechargeable Toy Car with 27MHz Remote Control",
    category: "Toy Box",
    price: "From Rs. 809.00",
    originalPrice: "Rs. 1,499.00",
    isOnSale: true,
    discountPercentage: "46% OFF",
    subtitle: "High-Speed Turbo Racing Car with LED Headlights & USB Fast Charging",
    tagline: "Ultra-responsive 27MHz steering controller with rugged aerodynamic racing chassis.",
    ageRange: "Ages 4-12",
    stemSubject: ["RF Transmission", "Electronics", "Kinematics"],
    ngssStandard: "MS-PS4-2 (Radio Frequencies & Waves)",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&q=80&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=800",
      puppyStemKitImg,
      gearBotImg
    ],
    printTimeHours: 4.0,
    filamentGramWeight: 150,
    material: "High-Grade ABS & Composite Polycarbonate",
    layerHeightMm: 0.16,
    infillPercent: 25,
    assemblyPartsCount: 8,
    description: "1:24 Scale high-performance remote control racing car engineered with multi-directional maneuvering (forward, reverse, left, right drift). Includes USB Type-C fast rechargeable lithium battery and bright headlights for night racing.",
    keyFeatures: [
      "Multi-Directional Control: Precision front steering wheel alignment and rear differential drive.",
      "Rechargeable Battery Pack: Type-C fast charging cable included for non-stop playtime.",
      "LED Headlights: High-luminance headlights activate automatically when accelerating forward.",
      "Anti-Collision Bumper: Durable shock-absorbent composite chassis frame."
    ],
    stemLearningGoals: [
      "Understand 27MHz radio frequency signal encoding and wireless motor control.",
      "Study wheel traction, center of gravity, and kinetic friction dynamics.",
      "Explore lithium battery cycle management and energy efficiency."
    ],
    assemblyInstructions: [
      "Step 1: Connect the included USB charging cable to the vehicle battery port until green indicator glows.",
      "Step 2: Install 2x AA batteries into the wireless handheld remote controller.",
      "Step 3: Switch the vehicle power ON and trim the front steering alignment wheel.",
      "Step 4: Take control of the track and test multi-directional racing maneuvers!"
    ],
    cadSpecs: {
      dimensions: "200 x 95 x 65 mm",
      clearanceTolerances: "0.20 mm precision gear mesh",
      softwareUsed: "Fusion 360 & Vector CAD",
      recommendedNozzle: "0.4 mm High-Flow Nozzle"
    }
  }
];

export const WORKSHOP_ITEMS: WorkshopItem[] = [
  {
    id: "workshop-prerna-school-vadnagar",
    title: "Prerna School Vadnagar STEM Workshop & Science Exhibits",
    category: "Classroom",
    subtitle: "Interactive Student Toy Making, Experiential Pedagogy & Science Center Exhibit Workshops at Prerna School, Vadnagar",
    targetAudience: "Prerna School Students (K-12), Science Teachers & Educators",
    duration: "Full-Day / Multi-Day Bootcamps",
    format: "Hands-on Workshop",
    image: classroomImg,
    galleryImages: [classroomImg, heroImg, puppyStemKitImg, rdPrinterImg, gearBotImg],
    description: "Engaging, experiential STEM training sessions and interactive science exhibits at Prerna School Vadnagar. Students and educators construct creative math toys, physics models, mechanical kits, and hands-on science center exhibits for inquiry-based learning.",
    outcomes: [
      "Deliver hands-on teacher training and STEM pedagogy for Prerna School educators.",
      "Design and assemble interactive math, physics, and mechanical science exhibits.",
      "Facilitate student toy-making design sprints and practical maker workshops in Vadnagar."
    ],
    curriculumModules: [
      { session: 1, title: "Experiential STEM Pedagogy", topic: "Integrating physical toys and exhibits into Prerna School's core science curriculum." },
      { session: 2, title: "Hands-on Toy Construction", topic: "Building mechanical linkages, gear bots, and motorized science kits." },
      { session: 3, title: "Interactive Science Exhibits", topic: "Designing large-scale experiential math & physics exhibits for school display." },
      { session: 4, title: "Student Facilitation & Assessment", topic: "Guiding design thinking, troubleshooting, and collaborative teamwork." }
    ],
    requiredMaterials: [
      "DIY STEM Activity Kits & Component Boxes",
      "Hands-on Science & Math Demonstration Models",
      "3D Printed Linkage & Gear Sets",
      "Workstation Toolkits & Safety Equipment"
    ],
    ngssAlignment: "MS-ETS1-2 (Engineering Design) & MS-PS3-5 (Energy Transfer)",
    studentProjectsCount: 500,
    testimonial: {
      quote: "The STEM workshop and science exhibits at Prerna School Vadnagar brought science concepts to life! Our students built their own working mechanical toys and understood physics effortlessly.",
      author: "Principal & Educator Team",
      role: "Prerna School, Vadnagar"
    }
  },
  {
    id: "workshop-basan-gandhinagar-gov-school",
    title: "Basan Gandhinagar Government School STEM Workshop",
    category: "Classroom",
    subtitle: "Hands-on Science, Mechanics & Math Toy Making with Government School Students in Basan, Gandhinagar",
    targetAudience: "Government School Students (Grades 6-10) & Teachers, Basan, Gandhinagar",
    duration: "Full-Day Experiential Workshop (6-8 Hours)",
    format: "Hands-on Workshop",
    image: classroomImg,
    galleryImages: [classroomImg, puppyStemKitImg, gearBotImg, kineticRoverImg, heroImg],
    description: "An experiential STEM & hands-on toy making workshop conducted for young learners at Government School, Basan, Gandhinagar. Students discover core principles of physics, mechanics, and geometry by building their own tangible low-cost science toys, balancing acrobats, motor circuits, and mechanical linkages from everyday and 3D printed materials.",
    outcomes: [
      "Construct working mechanical linkages, gravity rovers, and balancing toys using low-cost materials.",
      "Understand concepts of center of gravity, rotational inertia, and electric circuits through physical demonstration.",
      "Ignite curiosity and scientific temper among government school students through joyful experiential learning."
    ],
    curriculumModules: [
      { session: 1, title: "Center of Gravity & Kinetic Balance Toys", topic: "Constructing balancing birds, acrobats, and exploring stable equilibrium physics." },
      { session: 2, title: "Electricity & Simple DC Motor Circuits", topic: "Assembling motorized spinning tops, propeller cars, and basic series circuits." },
      { session: 3, title: "Mechanical Linkages & Walking Automata", topic: "Creating four-bar linkage mechanisms, scissor arms, and crawling robots." },
      { session: 4, title: "Interactive Science Fair & Student Demos", topic: "Students showcase and explain the working physics of their creations to teachers and classmates." }
    ],
    requiredMaterials: [
      "DIY STEM Activity Kits with DC motors, switches, and battery clips",
      "3D Printed linkage joints, gears, and wooden chassis struts",
      "Cardboard, skewers, rubber bands, and straw pivots",
      "Bilingual Gujarati & English illustrated activity guides"
    ],
    ngssAlignment: "MS-ETS1-2 (Engineering Design) & MS-PS3-5 (Energy Transfer)",
    studentProjectsCount: 350,
    testimonial: {
      quote: "The hands-on workshop by Dinesh at our Government School in Basan was transformative. Seeing children understand complex physics by building their own toys was truly inspiring!",
      author: "Headmaster & Science Teachers",
      role: "Government School, Basan, Gandhinagar"
    }
  },
  {
    id: "workshop-experiential-math-toys",
    title: "Experiential Math & Tangible Geometry Workshop",
    category: "Classroom",
    subtitle: "Hands-on Discovery of Polyhedra, Tensegrity & Mathematical Toys for Schools",
    targetAudience: "Students (Grades 5-12), Math Teachers & Educators",
    duration: "2-Day Intensive (12 Hours)",
    format: "Hands-on Workshop",
    image: cadDesignImg,
    galleryImages: [cadDesignImg, puppyStemKitImg, gearBotImg, classroomImg],
    description: "Transform abstract equations and geometric formulas into tactile mathematical models! Students and educators handcraft Euler characteristic polyhedra, tensegrity anti-gravity tables, conic section visualizers, and golden ratio spiral toys using laser-cut panels and 3D printed vertices.",
    outcomes: [
      "Deconstruct 3D Platonic and Archimedean solids through hands-on tactile vertex construction.",
      "Experience structural tensegrity and equilibrium physics using tension cables and compression struts.",
      "Empower math teachers with experiential classroom pedagogies aligned with NEP 2020."
    ],
    curriculumModules: [
      { session: 1, title: "Spatial Geometry & Platonic Solids", topic: "Building 3D regular polyhedra, exploring Euler's formula V - E + F = 2." },
      { session: 2, title: "Tensegrity & Equilibrium Physics", topic: "Designing floating tensegrity structures and calculating cable tension vectors." },
      { session: 3, title: "Curves, Conics & Mathematical Automata", topic: "Constructing parabola string art generators and hyperbola slice models." },
      { session: 4, title: "Pedagogical Integration & Classroom Sprints", topic: "Developing grade-specific inquiry lesson plans for middle and high school math." }
    ],
    requiredMaterials: [
      "Modular 3D Printed Vertex Connectors & Wood Struts",
      "Tensegrity Cable Rigging Kits & Turnbuckles",
      "Conic Section Model Blocks & Clear Acrylic Plates",
      "Student Discovery Workbooks & Activity Guides"
    ],
    ngssAlignment: "MS-ETS1-2 (Design Engineering) & CCSS.MATH.CONTENT.7.G.B.6",
    studentProjectsCount: 620,
    testimonial: {
      quote: "Dinesh's math toy workshop turned our most difficult geometry topics into pure joy! Every child held the shapes in their hands and understood proofs intuitively.",
      author: "Sunita Patel",
      role: "Senior Math Educator & STEM Coordinator"
    }
  },
  {
    id: "workshop-mechanical-linkages-automata",
    title: "Mechanical Linkages & 3D Toy Automata Bootcamp",
    category: "Classroom",
    subtitle: "Four-Bar Linkages, Cam Mechanisms & Interactive Mechanical Storytelling",
    targetAudience: "Students (Ages 9-16), Maker Lab Instructors & Hobbyists",
    duration: "3-Day Maker Camp (18 Hours)",
    format: "Maker Camp",
    image: gearBotImg,
    galleryImages: [gearBotImg, rapidPrototypingImg, classroomImg, rdPrinterImg],
    description: "An immersive mechanical engineering and maker camp where participants design and assemble mechanical toy automata. Learn how rotational motion converts to oscillating, reciprocating, and intermittent motion using four-bar linkages, Geneva drives, and eccentric cams.",
    outcomes: [
      "Master kinematic conversion: rotary to linear and reciprocating motion via cams and cranks.",
      "Fabricate custom four-bar linkages and calculate mechanical advantage and degree of freedom.",
      "Design an original motorized or hand-cranked character automaton ready for exhibition."
    ],
    curriculumModules: [
      { session: 1, title: "Kinematics & Mechanisms Fundamentals", topic: "Understanding cams, followers, Geneva wheels, and linkage nodes." },
      { session: 2, title: "CAD Modeling of Linkages", topic: "Simulating motion clearances and pivot tolerances in CAD software." },
      { session: 3, title: "Rapid Prototyping & Assembly", topic: "Laser-cutting MDF chassis, 3D printing gears, and assembling drive shafts." },
      { session: 4, title: "Mechanical Toy Showcase & Evaluation", topic: "Tuning movement cycles, gear ratios, and hosting a student automata expo." }
    ],
    requiredMaterials: [
      "Laser-Cut MDF Automata Base Boxes & Eccentric Cams",
      "Precision 3D Printed Spur & Bevel Gears",
      "Brass Pivot Pins, Bushings & Steel Drive Shafts",
      "Hand-Crank Grips & Micro DC Gear Motors"
    ],
    ngssAlignment: "MS-PS3-5 (Energy & Motion Transfer) & MS-ETS1-3 (Analyzing Design Solutions)",
    studentProjectsCount: 380,
    testimonial: {
      quote: "Seeing my hand-cranked bird flap its wings through mechanical linkages was the coolest thing I've ever built! I never knew physics could be this creative.",
      author: "Aarav Sharma (Grade 8)",
      role: "Young Innovator & Workshop Attendee"
    }
  },
  {
    id: "workshop-interactive-science-center-exhibits",
    title: "Large-Scale Interactive Science Exhibits Masterclass",
    category: "Classroom",
    subtitle: "Designing & Fabricating Science Center Exhibits for Discovery Galleries",
    targetAudience: "Science Center Curators, School STEM Leads & University Students",
    duration: "5-Day Masterclass (30 Hours)",
    format: "PD Seminar",
    image: heroImg,
    galleryImages: [heroImg, rdPrinterImg, cadDesignImg, classroomImg],
    description: "Comprehensive professional masterclass on designing, prototyping, and constructing robust, visitor-proof interactive science and math museum exhibits. Covers human factors, heavy-duty mechanism design, electrical safety, visitor engagement psychology, and rapid digital fabrication.",
    outcomes: [
      "Design durable, tamper-proof science exhibits capable of enduring thousands of daily visitors.",
      "Incorporate electro-mechanical actuators, sensors, and optical resonance phenomena.",
      "Prototype working museum-grade interactive demonstrations from concept to installation."
    ],
    curriculumModules: [
      { session: 1, title: "Principles of Experiential Science Communication", topic: "Analyzing high-engagement museum exhibits and visitor behavior heuristics." },
      { session: 2, title: "Structural Engineering & Material Selection", topic: "Sizing aluminum profiles, polycarbonate shields, and bearing assemblies." },
      { session: 3, title: "Electronics, Motors & Safe Power Systems", topic: "Integrating industrial power supplies, push-button resets, and safety interlocks." },
      { session: 4, title: "Fabrication & Live Testing", topic: "CNC routing, 3D printing custom brackets, and endurance stress testing." },
      { session: 5, title: "Gallery Installation & Maintenance Protocols", topic: "Commissioning exhibits, maintenance checklists, and educator walk-throughs." }
    ],
    requiredMaterials: [
      "Structural T-Slot Aluminum Extrusions & Hardware",
      "High-Torque Planetary Gearmotors & Optical Sensors",
      "Impact-Resistant Polycarbonate Safety Panels",
      "Universal Shop Power Tools & Assembly Fixtures"
    ],
    ngssAlignment: "HS-ETS1-2 (Complex Engineering Design) & HS-PS3-3 (Energy Transformations)",
    studentProjectsCount: 150,
    testimonial: {
      quote: "Dinesh possesses rare expertise in turning abstract scientific principles into rugged, gorgeous interactive museum exhibits that captivate both children and educators.",
      author: "Dr. K. Mehta",
      role: "Director of Science Outreach & Innovation"
    }
  }
];

export const RD_EXPERIMENTS: RDExperiment[] = [
  {
    id: "exp-material-anisotropy",
    title: "Anisotropy & Tensile Layer Adhesion Study",
    category: "R&D Lab",
    subtitle: "Quantitative Stress Testing of FDM Prints Across Material Families",
    experimentType: "Material Stress Test",
    image: rdPrinterImg,
    date: "July 2026",
    status: "Completed",
    abstract: "FDM 3D printed parts exhibit anisotropic mechanical properties due to layer-by-layer deposition. This experiment evaluated Z-axis tensile adhesion strength across PLA, PETG, TPU, and Carbon-Fiber PETG-CF under controlled load cells to establish design rules for high-impact educational toys.",
    hypothesis: "Higher nozzle temperatures with reduced layer fan speed will increase Z-axis interlaminar bond strength by at least 35% without degrading bridging overhangs.",
    findings: [
      "PETG at 245°C achieved 82% of its isotropic tensile strength along the Z-axis when layer fan was restricted to 30%.",
      "Carbon-Fiber PETG exhibited high stiffness (Young's Modulus +45%) but experienced brittle inter-layer shearing under impulse load.",
      "TPU (95A durometer) demonstrated 100% layer adhesion recovery with zero layer separation up to 300% elongation.",
      "A 0.16mm layer height provided the optimal balance between surface finish and tensile bond strength compared to 0.28mm layers."
    ],
    testParameters: [
      { label: "Nozzle Diameter", value: "0.4 mm Hardened Steel" },
      { label: "Test Specimen Standard", value: "ASTM D638 Type IV Dogbone" },
      { label: "Infill Pattern", value: "100% Concentric & 100% Rectilinear" },
      { label: "Tensile Tester Load", value: "5 kN Digital Universal Testing Machine" }
    ],
    specChartData: [
      { metric: "Tensile Strength (MPa)", plaScore: 55, petgScore: 48, tpuScore: 32 },
      { metric: "Z-Axis Adhesion %", plaScore: 62, petgScore: 84, tpuScore: 98 },
      { metric: "Impact Resistance (kJ/m²)", plaScore: 18, petgScore: 42, tpuScore: 95 },
      { metric: "Flexural Modulus (GPa)", plaScore: 3.4, petgScore: 2.1, tpuScore: 0.15 }
    ]
  },
  {
    id: "exp-tolerance-matrix",
    title: "Print-in-Place Clearance Matrix",
    category: "R&D Lab",
    subtitle: "Determining Optimal CAD Offset Tolerances for Tool-Free Classroom Assemblies",
    experimentType: "Tolerance Matrix",
    image: heroImg,
    date: "June 2026",
    status: "Completed",
    abstract: "Educational toys used in elementary classrooms must snap together easily without requiring force tools or glue. This research mapped radial clearance offsets from 0.10mm to 0.40mm across different slicer expansion settings.",
    hypothesis: "A 0.22mm radial gap combined with a -0.05mm slicer Haas XY compensation yields a smooth rotating fit across 95% of desktop FDM printers.",
    findings: [
      "0.10mm - 0.15mm gaps result in fused layers on entry-level printers without precise linear advance tuning.",
      "0.20mm - 0.25mm gaps provide ideal press-fit locking for snap joints and detent ball catches.",
      "0.30mm - 0.40mm gaps are necessary for print-in-place hinges and enclosed planetary gearboxes to prevent binding."
    ],
    testParameters: [
      { label: "Slicer Haas Offset", value: "-0.04 mm Inner / Outer" },
      { label: "Test Range", value: "0.10 mm to 0.45 mm (0.05 mm increments)" },
      { label: "Printers Tested", value: "Bambu Lab X1C, Prusa MK4, Creality Ender 3 V3" },
      { label: "Filament Tested", value: "Standard Hatchbox PLA 1.75mm" }
    ],
    specChartData: [
      { metric: "Fusion Likelihood %", plaScore: 90, petgScore: 70, tpuScore: 10 },
      { metric: "Freedom of Rotation", plaScore: 85, petgScore: 80, tpuScore: 95 },
      { metric: "Load Bearing (N)", plaScore: 120, petgScore: 140, tpuScore: 60 },
      { metric: "Wear Life (Cycles)", plaScore: 500, petgScore: 2200, tpuScore: 10000 }
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    categoryName: "CAD & 3D Modeling",
    iconName: "Box",
    skills: [
      { name: "Autodesk Fusion 360", level: 95, experienceYears: "8 Yrs", details: "Parametric modeling, surface design, gear equations, generative topology, and CAM toolpath generation.", tools: ["Parametric Sketching", "Sheet Metal", "Rendering", "Joints & Motion Studies"] },
      { name: "SolidWorks", level: 88, experienceYears: "6 Yrs", details: "Complex assemblies, weldments, finite element analysis (FEA), mold design, and technical drawing standards.", tools: ["FEA Stress Simulation", "Mating Assemblies", "Drafting"] },
      { name: "Blender & Organic CAD", level: 80, experienceYears: "5 Yrs", details: "Organic sculpts for Ergonomic handles, Voronoi lattices, and 3D web visualizations.", tools: ["Sculpting", "Mesh Repair", "Generative Nodes"] },
      { name: "OpenSCAD", level: 85, experienceYears: "4 Yrs", details: "Code-based algorithmic CAD for customizable parametric math toys and algorithmic lattices.", tools: ["Math Functions", "CSG Geometry", "Customizer Libraries"] }
    ]
  },
  {
    categoryName: "3D Fabrication & Prototyping",
    iconName: "Printer",
    skills: [
      { name: "FDM Additive Manufacturing", level: 98, experienceYears: "9 Yrs", details: "Multi-material printing, Bambu / Prusa / Voron motion system tuning, custom Klipper firmware macros, and high-speed input shaping.", tools: ["OrcaSlicer", "PrusaSlicer", "Klipper Firmware", "PLA/PETG/TPU/CF"] },
      { name: "SLA Resin Printing", level: 85, experienceYears: "5 Yrs", details: "High-precision master molds, micro-gears, optical clear prints, resin washing/curing safety protocols.", tools: ["Formlabs Form 3", "ChituBox", "Post-Curing Chambers"] },
      { name: "Laser Cutting & CNC Milling", level: 82, experienceYears: "6 Yrs", details: "LightBurn vector pathing for acrylic gearboxes, birch plywood structural frames, and desktop CNC milling.", tools: ["LightBurn", "G-Code Generation", "Feeds & Speeds"] }
    ]
  },
  {
    categoryName: "Curriculum Development & STEM Pedagogy",
    iconName: "GraduationCap",
    skills: [
      { name: "NGSS Standards Alignment", level: 92, experienceYears: "7 Yrs", details: "Authoring K-12 STEM lesson units mapped directly to Next Generation Science Standards (Forces, Energy, Design).", tools: ["NGSS Framework", "Formative Rubrics", "3D Learning Cycles"] },
      { name: "Maker Education & Workshop Design", level: 96, experienceYears: "8 Yrs", details: "Designing safe, inclusive maker spaces, student design sprint hackathons, and educator professional development.", tools: ["Design Thinking", "Scaffolded Rubrics", "Safety Protocols"] },
      { name: "Educational Product Testing", level: 90, experienceYears: "6 Yrs", details: "User testing prototypes with K-12 students, analyzing ergonomics, snap resistance, and cognitive engagement.", tools: ["User Observational Testing", "Durable Product Testing", "Feedback Loops"] }
    ]
  },
  {
    categoryName: "Electronics & Embedded Systems",
    iconName: "Cpu",
    skills: [
      { name: "Arduino & Micro:bit", level: 88, experienceYears: "7 Yrs", details: "Integrating telemetry sensors, servo motors, solar sensors, and LED indicators into 3D printed chassis.", tools: ["C++", "Block Coding", "I2C / SPI Sensors", "Servo Control"] },
      { name: "KiCad PCB Design", level: 75, experienceYears: "3 Yrs", details: "Designing custom breakout boards and solderless connector shields for classroom robotics kits.", tools: ["Schematic Capture", "PCB Layout", "BOM Sourcing"] }
    ]
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'service-3d-design',
    title: '3D Designing & CAD Modeling',
    category: 'Services',
    badge: '3D CAD DESIGN',
    iconName: 'Box',
    shortDesc: 'Custom 3D parametric CAD modeling, gear kinematics, mechanical mechanism design & toy engineering.',
    fullDesc: 'We offer professional 3D CAD modeling tailored for educational models, mechanical toys, interactive science exhibits, and custom plastic parts. Using Fusion 360, SolidWorks, and OpenSCAD.',
    highlights: ['Parametric CAD Modeling', 'Kinematic Gear & Linkage Design', 'Tolerance & Snap-fit Optimization', '3D Print-Ready STEP & STL Files'],
    deliverables: ['STEP / IGES / STL Files', 'Assembly Renderings', 'Bill of Materials (BOM)'],
    image: cadDesignImg,
    galleryImages: [cadDesignImg, rapidPrototypingImg, gearBotImg, rdPrinterImg]
  },
  {
    id: 'service-3d-printing',
    title: '3D Printing & Fabrication',
    category: 'Services',
    badge: 'HIGH-PRECISION PRINTING',
    iconName: 'Printer',
    shortDesc: 'Rapid 3D printing in FDM & Resin (PLA, PETG, TPU, ABS) with high tolerance for functional models.',
    fullDesc: 'High-speed, multi-material 3D printing service for custom educational toys, replacement machine parts, school lab kits, and rapid batch manufacturing.',
    highlights: ['0.08mm - 0.28mm Layer Resolution', 'Multi-color & Multi-material Printing', 'High Durability PETG & Flexible TPU', 'Custom Color Matching'],
    deliverables: ['Finished 3D Printed Parts', 'Post-processed & Assembled Models', 'Quality Check Report'],
    image: rdPrinterImg,
    galleryImages: [rdPrinterImg, filamentSuppliesImg, rapidPrototypingImg, gearBotImg]
  },
  {
    id: 'service-prototyping',
    title: 'Rapid Prototyping & Product Testing',
    category: 'Services',
    badge: 'FUNCTIONAL PROTOTYPES',
    iconName: 'Wrench',
    shortDesc: 'From napkin sketch to working physical prototype with real-world mechanical testing.',
    fullDesc: 'Full lifecycle rapid prototyping for STEM products, classroom tools, and mechanical inventions. We iterate quickly using 3D printing and digital fabrication.',
    highlights: ['Functional Mechanical Testing', 'Child-Safe Ergonomic Evaluation', 'Iterative Design Cycles', 'Pre-production Tooling Prep'],
    deliverables: ['Working Physical Prototype', 'Iterative Test Log', 'Design Optimization Plan'],
    image: rapidPrototypingImg,
    galleryImages: [rapidPrototypingImg, rdPrinterImg, cadDesignImg, puppyStemKitImg]
  }
];

export const GOODS_LIST: GoodsItem[] = [
  {
    id: 'goods-filament',
    title: '3D Printer Filaments',
    category: 'Goods & Supplies',
    badge: '3D MATERIALS',
    iconName: 'Layers',
    shortDesc: 'High-grade PLA+, PETG, TPU, and Specialty CF filaments in vibrant colors for high-quality 3D printing.',
    specifications: ['1.75mm Precision Diameter (±0.02mm)', 'PLA, PETG, TPU, Carbon Fiber PETG', '1kg Spools & Sample Packs', 'Zero Clogging Formula'],
    availability: 'In Stock / Custom Colors On Request',
    image: filamentSuppliesImg,
    galleryImages: [filamentSuppliesImg, rdPrinterImg, gearBotImg]
  },
  {
    id: 'goods-printers',
    title: '3D Printers & Lab Equipment',
    category: 'Goods & Supplies',
    badge: 'HARDWARE',
    iconName: 'Printer',
    shortDesc: 'Desktop 3D printers, school lab setup packages, spare nozzles, heated beds, and maintenance kits.',
    specifications: ['FDM & Resin Desktop Printers', 'Enclosed & Safe for School Labs', 'Auto-Bed Leveling & High-Speed', 'Full Technical Support & Setup'],
    availability: 'Available for Order & Installation',
    image: rdPrinterImg,
    galleryImages: [rdPrinterImg, filamentSuppliesImg, cadDesignImg]
  },
  {
    id: 'goods-robotics',
    title: 'Robotics & Arduino Components',
    category: 'Goods & Supplies',
    badge: 'ELECTRONICS',
    iconName: 'Cpu',
    shortDesc: 'Arduino UNO/Nano boards, microcontrollers, sensors, servo motors, jumper wires, and breadboards.',
    specifications: ['Arduino UNO R3 & Nano V3', 'Ultrasonic, IR, Solar & Gyro Sensors', 'SG90 & MG996R Servo Motors', 'Solderless Jumper Wire Kits'],
    availability: 'In Stock / Ready Kits',
    image: kineticRoverImg,
    galleryImages: [kineticRoverImg, puppyStemKitImg, gearBotImg]
  },
  {
    id: 'goods-toys-puzzles',
    title: 'STEM Toys & Math Puzzles',
    category: 'Goods & Supplies',
    badge: 'TOYS & EXHIBITS',
    iconName: 'Box',
    shortDesc: '3D printed mechanical toys, interactive math puzzles, optical illusions, and DIY science kits.',
    specifications: ['100% Non-Toxic Durable PLA/PETG', 'Interactive Gear Mechanics', 'Curriculum-Aligned Math Models', 'Custom Branding for Schools'],
    availability: 'In Stock / Batch Production',
    image: gearBotImg,
    galleryImages: [gearBotImg, kineticRoverImg, puppyStemKitImg]
  }
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'proj-stem-exhibits',
    title: 'The Ancient Secrets of Platonic Solid',
    category: 'Projects',
    badge: 'CCL EXHIBITS',
    image: classroomImg,
    galleryImages: [classroomImg, heroImg, puppyStemKitImg, rdPrinterImg],
    subtitle: 'Large-scale physical hands-on science and math models built for schools & science centers.',
    description: 'Designed and fabricated interactive physical exhibits showcasing wave motion, pythagorean theorem, mechanical advantage, and magnetic levitation for experiential student learning.',
    highlights: ['3D Printed Mechanical Components', 'Interactive Student Engagement', 'Curriculum-Aligned Experiments'],
    toolsUsed: ['SolidWorks', 'Fusion 360', 'FDM 3D Printing', 'Woodworking & Acrylic Fabrication']
  },
  {
    id: 'proj-diy-motorized-kits',
    title: 'DIY Mechanical Motorized STEM Toys',
    category: 'Projects',
    badge: 'TOY DESIGN',
    image: puppyStemKitImg,
    galleryImages: [puppyStemKitImg, gearBotImg, kineticRoverImg, classroomImg],
    subtitle: 'Custom motorized mechanical kits for hands-on learning of linkages, gear ratios, and motors.',
    description: 'Developed complete modular kit sets enabling school children to construct working mechanical dogs, gear trains, and kinetic vehicles with simple snap-fit assemblies.',
    highlights: ['Snap-fit Assembly (No Glue)', 'DC Motor & Battery Box Integration', 'Child-Safe Ergonomics'],
    toolsUsed: ['3D CAD Modeling', 'Rapid Prototyping', 'Laser Cutting', 'Testing & Iteration']
  },
  {
    id: 'proj-teacher-stem-workshops',
    title: 'Teacher Training & Experiential STEM Pedagogy',
    category: 'Projects',
    badge: 'EDUCATION WORKSHOPS',
    image: heroImg,
    galleryImages: [heroImg, classroomImg, gearBotImg, cadDesignImg],
    subtitle: 'Conducting hands-on training for educators to create engaging math and science toys.',
    description: 'Trained hundreds of science teachers and educators in incorporating low-cost, 3D printed, and handcrafted toys into daily classroom lessons.',
    highlights: ['Multi-Day Educator Bootcamps', 'Experiential Learning Models', 'Interactive Classroom Demos'],
    toolsUsed: ['CAD for Teachers', 'STEM Pedagogy', 'Interactive Toy Demonstration']
  }
];
