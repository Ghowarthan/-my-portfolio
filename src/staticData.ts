import {
  ProfileBanner,
  WorkPermit,
  TimelineItem,
  Project,
  Certification,
  ContactMe,
  Skill
} from './types';

export const profileBannerData: ProfileBanner = {
  backgroundImage: {
    url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1950&q=80"
  },
  headline: "Robotics & Autonomous Systems Engineer | M.S. Student @ Arizona State University",
  resumeLink: {
    url: process.env.PUBLIC_URL + "/resume.pdf"
  },
  linkedinLink: "https://www.linkedin.com/in/ghowarthan-k-5902a4284",
  profileSummary: "Mechanical engineer currently pursuing M.S. in Robotics & Autonomous Systems (Systems Engineering) at Arizona State University. Propulsion Engineer for Project BRIMSTONE (ASU-ARCS) working on liquid-propellant VTVL rocket landers. Experienced in manufacturing engineering, line transfer, and industrial automation at Doosan Bobcat and SRM Industries. Passionate about robotics systems, ROS 2, industrial automation, CAD & simulation (SolidWorks, ANSYS, Creo), and next-generation autonomous technologies."
};

export const workPermitData: WorkPermit = {
  visaStatus: "F-1 Student Visa (USA)",
  expiryDate: new Date("2028-05-31"),
  summary: "Currently enrolled in M.S. Robotics and Autonomous Systems (Systems Engineering) at Arizona State University. Fully authorized to work in the United States via CPT (Curricular Practical Training) for internships and eligible for up to 3 years of STEM OPT post-graduation with no immediate employer visa sponsorship required.",
  additionalInfo: "Actively seeking Summer 2027 Engineering Internships in Robotics, Automation, Manufacturing, and Control Systems nationwide."
};

export const timelineData: TimelineItem[] = [
  {
    timelineType: 'education',
    name: "Arizona State University (ASU)",
    title: "Master of Science in Robotics and Autonomous Systems (Systems Engineering)",
    techStack: "Tempe, Arizona, USA | Aug 2026 – 2028",
    summaryPoints: [
      "Specialization in Autonomous Systems Engineering, Industrial Automation, and Intelligent Control Systems.",
      "Relevant Coursework: Robotic Systems I, Machine Learning and AI, Applied Linear Algebra for Engineers."
    ],
    dateRange: "Aug 2026 - 2028"
  },
  {
    timelineType: 'work',
    name: "Arizona State University - ARCS (Aerial, Robotics, and Control Systems)",
    title: "Propulsion Engineer – Project BRIMSTONE",
    techStack: "VTVL Lander, Propulsion Feed Systems, Fluid Dynamics, GNC, SolidWorks",
    summaryPoints: [
      "Contributing to the propulsion subsystem of a liquid-propellant VTVL lander built for the Collegiate Propulsive Landing Challenge (autonomous vertical takeoff, hover, and propulsive landing).",
      "Sizing the propellant feed system and performing pressure and flow analyses to optimize combustion performance.",
      "Collaborating across the design-build-test cycle alongside the avionics and GNC teams responsible for closed-loop vehicle control."
    ],
    dateRange: "Aug 2026 - Present"
  },
  {
    timelineType: 'work',
    name: "Doosan Bobcat India Private Ltd",
    title: "Manufacturing Engineering – Portable Air Compressor Assembly & Backhoe Loader",
    techStack: "SolidWorks, Creo, Lean / Kaizen, 5S, Line Balancing, PFMEA, MBOM, SOP, SWI",
    summaryPoints: [
      "Supported end-to-end technology transfer of portable air compressor production to a new plant: established assembly lines, workstation layouts, process definition, tooling, and manufacturing documentation.",
      "Deployed on-site to Bengaluru plant to capture baseline manufacturing data (process sequences, cycle times, tooling and fixtures).",
      "Improved assembly line processes through cycle-time studies and line balancing, reducing station cycle time by 15% and takt variance by 30 seconds across 5 stations.",
      "Designed assembly fixtures and material-handling trolleys in SolidWorks and Creo, eliminating 8 minutes of non-value-added handling per unit.",
      "Authored Standard Work Instructions (SWI), SOPs, Process Flow Diagrams, and MBOMs; developed PFMEA and Control Plans for new compressor lines.",
      "Supported robotic crane-assisted installation of heavy assemblies (running gear, air compressors, axles) on the backhoe loader line, improving installation repeatability and operator safety."
    ],
    dateRange: "Jan 2026 - Aug 2026"
  },
  {
    timelineType: 'work',
    name: "SRM Industries",
    title: "Manufacturing Engineering",
    techStack: "Sheet Metal Fabrication, CNC Machinery, DFM Reviews, Quality Assurance",
    summaryPoints: [
      "Owned sheet metal fabrication from raw material intake to final part delivery, operating CNC machinery and optimizing cutting paths for material utilization and throughput.",
      "Enforced quality through in-process and dimensional inspections, tracing recurring failure modes to corrective actions that reduced rework.",
      "Standardized fabrication practices and safety requirements across the work cell.",
      "Partnered with the design team on DFM reviews, driving part cost reduction and production efficiency gains."
    ],
    dateRange: "Jan 2025 - Jan 2026"
  },
  {
    timelineType: 'education',
    name: "Panimalar Engineering College",
    title: "Bachelor of Engineering, Mechanical Engineering",
    techStack: "GPA: 7.14 / 10 | Chennai, India",
    summaryPoints: [
      "Relevant Coursework: Mechanical Design & Simulation, Mechanics of Materials, Design of Transmission Systems, Engineering Mathematics.",
      "Professional Readiness for Innovation, Employability, Entrepreneurship, and Organizational Behavior & Ethical Practices."
    ],
    dateRange: "2021 - 2025"
  },
  {
    timelineType: 'work',
    name: "Chennai Metro Rail Limited (CMRL)",
    title: "Engineering Intern – Rolling Stock",
    techStack: "Rolling Stock Subsystems, Train Operations, Railway Standards",
    summaryPoints: [
      "Gained practical knowledge of rolling stock subsystems, train operations, and maintenance procedures across 24/7 transit operations.",
      "Mapped equipment reliability and failure modes against railway safety and performance standards."
    ],
    dateRange: "Jun 2024 - Jul 2024"
  },
  {
    timelineType: 'work',
    name: "SRM Industries",
    title: "Engineering Intern – Sheet Metal Fabrication",
    techStack: "Metal Cutting, Bending & Forming Machinery, Precision Tolerances",
    summaryPoints: [
      "Hands-on operation of metal cutting, bending, and forming machinery on production parts, holding tight dimensional tolerances.",
      "Gained shop-floor understanding of fabrication process capability and downstream assembly fit."
    ],
    dateRange: "May 2024 - Jun 2024"
  },
  {
    timelineType: 'work',
    name: "National Small Industries Corporation (NSIC)",
    title: "AI & Machine Learning Intern",
    techStack: "Python, Machine Learning, Data Preprocessing, Model Evaluation",
    summaryPoints: [
      "Developed and evaluated machine learning models end to end: data preprocessing, feature preparation, and model evaluation.",
      "Built foundational AI & ML skills applied to intelligent robotics and automated systems."
    ],
    dateRange: "Jan 2022 - Jan 2022"
  }
];

/**
 * Project categories, in the order they appear on the Projects page.
 * Every project's `category` must be one of these names.
 */
export const projectCategories: string[] = [
  "Featured Projects",
  "Coursework (ASU)",
  "Mechanical Design & Product Development",
  "Digital Twin & Digital Manufacturing",
  "Robotics & Automation",
  "Autonomous Systems",
  "Systems Engineering",
  "Manufacturing & Process Engineering",
  "Industrial Engineering & Optimization",
  "Aerospace, Automotive & Propulsion",
  "Additive Manufacturing, Materials & Quality"
];

/*
 * STATUS: each project is 'Completed', 'In Progress' or 'Planned'.
 * Change the `status` value as you finish each project; the page's
 * counters and filters update automatically.
 */
export const projectsData: Project[] = [
  // ───────────── Featured Projects ─────────────
  {
    title: "Project BRIMSTONE: Liquid Propellant VTVL Rocket Lander",
    description: "Contributing to the propulsion subsystem of an autonomous liquid-propellant VTVL rocket lander for the Collegiate Propulsive Landing Challenge. Sizing the propellant feed system and performing pressure and flow analyses to optimize combustion performance alongside avionics and GNC teams.",
    techUsed: "Propulsion, Fluid Dynamics, GNC, Autonomous Systems, SolidWorks",
    category: "Featured Projects",
    status: "In Progress",
    image: { url: process.env.PUBLIC_URL + "/brimstone-lander.jpg" }
  },
  {
    title: "Structural Analysis & Experimental Validation of Hybrid Composite Car Body",
    description: "Designed and analyzed a lightweight automotive body using hybrid composite materials in CATIA and ANSYS. Manufactured and destructively tested specimens to validate the simulation model, achieving improved strength at 75% lower weight than conventional automotive materials.",
    techUsed: "CATIA, ANSYS, FEA Simulation, Composite Materials, Mechanical Testing",
    category: "Featured Projects",
    status: "Completed",
    image: { url: process.env.PUBLIC_URL + "/structural-analysis.jpg" }
  },
  {
    title: "RFID-Based Intelligent Car Ignition System",
    description: "Developed an IoT and RFID-based automotive ignition system that requires a verified RFID tag integrated with the driver's license to start the vehicle, significantly boosting anti-theft security and automating ignition operations.",
    techUsed: "Embedded C, RFID, IoT, Automotive Electronics, Circuit Design",
    category: "Featured Projects",
    status: "Completed",
    image: { url: process.env.PUBLIC_URL + "/rfid-project.jpg" }
  },
  {
    title: "Bio-Composite Material for Low-Weight Engineering Applications",
    description: "Investigated a sustainable bio-composite material fabricated by reinforcing Shorea robusta epoxy with snail shell particulates. Conducted mechanical characterization tests to evaluate tensile and flexural strength for lightweight engineering components.",
    techUsed: "Materials Science, Biocomposites, Mechanical Testing, Sustainable Engineering",
    category: "Featured Projects",
    status: "Completed",
    image: { url: process.env.PUBLIC_URL + "/bio-composite.jpg" }
  },

  // ───────────── Coursework (ASU) ─────────────
  {
    title: "Maze-Solving Robot with Dobot Arm",
    description: "Vision-guided maze solver on a Dobot robotic arm. Calibrated the camera to map image pixels to robot coordinates, detected the maze from the camera image, planned the shortest route with breadth-first search (BFS), and executed the path with the arm. Demonstrated and checked off by the TA.",
    techUsed: "Python, OpenCV, Camera Calibration, BFS Path Planning, Dobot",
    category: "Coursework (ASU)",
    status: "Completed",
    course: "Project 1",
    icon: "maze"
  },
  {
    title: "Machine Learning on the Blood Transfusion Dataset",
    description: "Compared unsupervised and supervised learning on the UCI Blood Transfusion dataset (748 donors, 24% positive class): a from-scratch online k-means, plus Naive Bayes, SVM, Bagging and AdaBoost classifiers and Gaussian-process regression. Because plain accuracy is misleading on imbalanced data, models were ranked on balanced accuracy and F1; Bagging performed best (balanced accuracy 0.606, F1 0.389).",
    techUsed: "Python, scikit-learn, Machine Learning, Ensemble Methods, K-Means",
    category: "Coursework (ASU)",
    status: "Completed",
    course: "RAS 585 · Assignment 3",
    icon: "ml"
  },
  {
    title: "YOLO Object Detection & Palletizing with Dobot Magician Lite",
    description: "Combines YOLO object detection with a palletizing routine on the Dobot Magician Lite: the camera detects and localizes parts, and the arm picks them and places them in a pallet pattern.",
    techUsed: "Python, YOLO, OpenCV, Dobot Magician Lite, Palletizing",
    category: "Coursework (ASU)",
    status: "In Progress",
    course: "RAS 545 · Lab 3",
    icon: "vision"
  },
  {
    title: "2-DOF RR Robot Arm Controller",
    description: "Designing a controller for a two-link revolute-revolute (RR) robot arm in MATLAB/Simulink, built on the arm's dynamic model.",
    techUsed: "MATLAB & Simulink, Robot Dynamics, Control Systems",
    category: "Coursework (ASU)",
    status: "In Progress",
    course: "Robot Dynamics",
    icon: "robot"
  },

  // ───────────── Mechanical Design & Product Development ─────────────
  {
    title: "EV Chassis Design and Structural Optimization",
    description: "Design and FEA-driven optimization of a lightweight electric-vehicle chassis frame, balancing torsional stiffness, crash load paths and mass for a battery-electric platform.",
    techUsed: "SolidWorks, ANSYS, FEA Simulation, Structural Optimization",
    category: "Mechanical Design & Product Development",
    status: "Planned",
    icon: "car"
  },
  {
    title: "Robotic Arm Mechanical Design and End-Effector",
    description: "Mechanical design of a multi-DOF robotic arm and a custom end-effector: link and joint sizing, actuator and reducer selection, and stress and deflection checks under payload.",
    techUsed: "SolidWorks, ANSYS, Robot Kinematics, 3D Printing",
    category: "Mechanical Design & Product Development",
    status: "Planned",
    icon: "robot"
  },
  {
    title: "High-Efficiency Gearbox Design and Optimization",
    description: "Design of a compact, high-efficiency gearbox: gear ratio and tooth geometry selection, bending and contact stress analysis, bearing selection, and minimization of transmission losses.",
    techUsed: "SolidWorks, ANSYS, MATLAB, Gear Design",
    category: "Mechanical Design & Product Development",
    status: "Planned",
    icon: "gear"
  },
  {
    title: "Topology Optimization of Aerospace Components",
    description: "Topology optimization of a load-bearing aerospace bracket to reduce mass while meeting stiffness and safety-factor targets, followed by redesign for additive manufacturing.",
    techUsed: "ANSYS, Topology Optimization, Fusion 360, Additive Manufacturing",
    category: "Mechanical Design & Product Development",
    status: "Planned",
    icon: "plane"
  },

  // ───────────── Digital Twin & Digital Manufacturing ─────────────
  {
    title: "Smart Factory Digital Twin – NVIDIA Omniverse",
    description: "A physically accurate digital twin of a smart factory cell in NVIDIA Omniverse, linking USD scene models to process data for layout validation and what-if simulation.",
    techUsed: "NVIDIA Omniverse, USD, Python, Digital Twin",
    category: "Digital Twin & Digital Manufacturing",
    status: "Planned",
    icon: "factory"
  },
  {
    title: "Automotive Assembly Plant – Discrete Event Simulation",
    description: "Discrete event simulation of an automotive assembly plant to locate bottlenecks, size buffers and test throughput scenarios before committing to layout changes.",
    techUsed: "Discrete Event Simulation, Python, Throughput Analysis, Line Balancing",
    category: "Digital Twin & Digital Manufacturing",
    status: "Planned",
    icon: "car"
  },
  {
    title: "Real-Time Machine Digital Twin and Predictive Maintenance",
    description: "A real-time digital twin that streams machine sensor data, mirrors machine state, and uses machine-learning anomaly detection to flag likely failures before they cause downtime.",
    techUsed: "Python, IoT, Machine Learning, Predictive Maintenance",
    category: "Digital Twin & Digital Manufacturing",
    status: "Planned",
    icon: "chip"
  },
  {
    title: "Automated Warehouse Digital Twin",
    description: "Digital twin of an automated warehouse modelling AGV/AMR traffic, storage and retrieval, and order flow to evaluate layout and fleet-size decisions.",
    techUsed: "NVIDIA Isaac Sim, Python, Digital Twin, Logistics Simulation",
    category: "Digital Twin & Digital Manufacturing",
    status: "Planned",
    icon: "warehouse"
  },

  // ───────────── Robotics & Automation ─────────────
  {
    title: "ROS 2 Industrial Robotic Manipulation",
    description: "Industrial manipulator pipeline in ROS 2: URDF modelling, MoveIt 2 motion planning, collision-aware trajectories and execution in simulation.",
    techUsed: "ROS 2, MoveIt 2, Gazebo, RViz, Python",
    category: "Robotics & Automation",
    status: "Planned",
    icon: "robot"
  },
  {
    title: "Autonomous Mobile Robot – Isaac Sim and ROS 2",
    description: "An autonomous mobile robot simulated in NVIDIA Isaac Sim and integrated with the ROS 2 navigation stack for mapping, localization and goal-directed navigation.",
    techUsed: "NVIDIA Isaac Sim, ROS 2, Nav2, Python",
    category: "Robotics & Automation",
    status: "Planned",
    icon: "route"
  },
  {
    title: "Automated Robotic Welding and Assembly Cell",
    description: "Design of an automated robotic welding and assembly cell: cell layout, fixture design, robot path programming, reach and cycle-time studies, and safety zoning.",
    techUsed: "KUKA Robotics, SolidWorks, Robot Simulation, Cycle Time Analysis",
    category: "Robotics & Automation",
    status: "Planned",
    icon: "weld"
  },
  {
    title: "Vision-Based Robotic Pick-and-Place",
    description: "Camera-guided pick-and-place: object detection, pixel-to-robot coordinate calibration and grasp execution on a robotic arm.",
    techUsed: "Python, OpenCV, YOLO, Camera Calibration, Robot Kinematics",
    category: "Robotics & Automation",
    status: "Planned",
    icon: "box"
  },

  // ───────────── Autonomous Systems ─────────────
  {
    title: "Autonomous Vehicle Simulation – CARLA",
    description: "An autonomous driving stack tested in the CARLA simulator, with perception, path planning and vehicle control evaluated across traffic scenarios.",
    techUsed: "CARLA, Python, ROS 2, Path Planning, Control Systems",
    category: "Autonomous Systems",
    status: "Planned",
    icon: "car"
  },
  {
    title: "LiDAR-Based SLAM and Autonomous Navigation",
    description: "LiDAR SLAM to build maps and localize a mobile robot, feeding a navigation stack for obstacle-aware autonomous driving.",
    techUsed: "ROS 2, LiDAR, SLAM, Nav2, Gazebo",
    category: "Autonomous Systems",
    status: "Planned",
    icon: "lidar"
  },
  {
    title: "Autonomous UAV Navigation and Control",
    description: "UAV flight control and autonomous waypoint navigation: dynamics modelling, cascaded attitude and position control, and software-in-the-loop flight testing.",
    techUsed: "MATLAB & Simulink, ROS 2, Gazebo, Control Systems",
    category: "Autonomous Systems",
    status: "Planned",
    icon: "drone"
  },
  {
    title: "Multi-Robot Coordination and Fleet Optimization",
    description: "Coordination of a multi-robot fleet: task allocation, conflict-free path planning and traffic management to maximize fleet throughput.",
    techUsed: "ROS 2, Python, Multi-Agent Planning, Optimization",
    category: "Autonomous Systems",
    status: "Planned",
    icon: "fleet"
  },

  // ───────────── Systems Engineering ─────────────
  {
    title: "Model-Based Systems Engineering for an Autonomous Robot",
    description: "MBSE of an autonomous robot: requirements, functional and physical architecture, interfaces and verification traceability captured in SysML models.",
    techUsed: "MBSE, SysML, Requirements Engineering, V-Model",
    category: "Systems Engineering",
    status: "Planned",
    icon: "sitemap"
  },
  {
    title: "Hardware-in-the-Loop Testing for Autonomous Systems",
    description: "A hardware-in-the-loop test bench that runs real controller hardware against a simulated plant, for repeatable and safe validation of autonomous behaviours.",
    techUsed: "MATLAB & Simulink, HIL Testing, Embedded C, Control Systems",
    category: "Systems Engineering",
    status: "Planned",
    icon: "chip"
  },
  {
    title: "Autonomous System Reliability and Failure Analysis",
    description: "Reliability and failure analysis for an autonomous system: FMEA and fault-tree analysis, failure-rate modelling, and design mitigations to improve mission reliability.",
    techUsed: "FMEA, Fault Tree Analysis, Reliability Engineering, MATLAB",
    category: "Systems Engineering",
    status: "Planned",
    icon: "shield"
  },

  // ───────────── Manufacturing & Process Engineering ─────────────
  {
    title: "Automotive Assembly Line Optimization and Line Balancing",
    description: "Time studies and line balancing for an automotive assembly line to reduce takt variance, rebalance station work content and remove bottlenecks.",
    techUsed: "Line Balancing, Time Studies, Lean Manufacturing, Takt Time Analysis",
    category: "Manufacturing & Process Engineering",
    status: "Planned",
    icon: "balance"
  },
  {
    title: "Lean Manufacturing and Kaizen Improvement",
    description: "Lean and Kaizen improvement of a production process: value stream mapping, waste identification, 5S and standard work to cut lead time and non-value-added activity.",
    techUsed: "Lean Manufacturing, Kaizen, 5S, Value Stream Mapping",
    category: "Manufacturing & Process Engineering",
    status: "Planned",
    icon: "kaizen"
  },
  {
    title: "PFMEA-Based Manufacturing Process Improvement",
    description: "PFMEA-driven improvement of a manufacturing process: ranking failure modes by risk, implementing corrective actions and locking them in through control plans.",
    techUsed: "PFMEA, Control Plans, Root Cause Analysis, Quality Engineering",
    category: "Manufacturing & Process Engineering",
    status: "Planned",
    icon: "checklist"
  },
  {
    title: "Greenfield Manufacturing Facility and Assembly Line Design",
    description: "Greenfield facility and assembly line design: capacity planning, plant layout, workstation design, material flow and process documentation (PFD, MBOM, SOP).",
    techUsed: "Facility Layout, Capacity Planning, Process Flow Diagrams, MBOM, SolidWorks",
    category: "Manufacturing & Process Engineering",
    status: "Planned",
    icon: "building"
  },

  // ───────────── Industrial Engineering & Optimization ─────────────
  {
    title: "Automotive Factory Material Flow Optimization",
    description: "Material flow analysis for an automotive factory: flow-path mapping, line-side supply and layout changes to reduce travel distance and handling.",
    techUsed: "Material Flow Analysis, Layout Optimization, Lean Manufacturing, Simulation",
    category: "Industrial Engineering & Optimization",
    status: "Planned",
    icon: "flow"
  },
  {
    title: "AI-Based Production Scheduling and Optimization",
    description: "Production scheduling that combines mathematical optimization and machine learning to minimize makespan and late orders under machine and labour constraints.",
    techUsed: "Python, Optimization, Machine Learning, Operations Research",
    category: "Industrial Engineering & Optimization",
    status: "Planned",
    icon: "calendar"
  },
  {
    title: "AGV Fleet Routing and Material Handling Optimization",
    description: "Routing and dispatching of an AGV fleet for material handling: vehicle routing models, congestion-aware dispatch rules and fleet-size trade-offs.",
    techUsed: "Python, Vehicle Routing, Optimization, Simulation",
    category: "Industrial Engineering & Optimization",
    status: "Planned",
    icon: "truck"
  },

  // ───────────── Aerospace, Automotive & Propulsion ─────────────
  {
    title: "Rocket Engine Design and Performance Simulation",
    description: "Liquid rocket engine design and performance simulation: combustion thermochemistry, chamber and nozzle sizing, and thrust and specific-impulse prediction across operating conditions, building on Project BRIMSTONE propulsion work.",
    techUsed: "Propulsion, MATLAB, Thermodynamics, Fluid Dynamics",
    category: "Aerospace, Automotive & Propulsion",
    status: "Planned",
    icon: "rocket"
  },
  {
    title: "EV Battery Pack Design and Thermal Management",
    description: "EV battery pack design: cell arrangement, module and pack structure, and a liquid-cooling thermal management system checked with thermal and CFD analysis.",
    techUsed: "SolidWorks, ANSYS, Thermal Analysis, CFD",
    category: "Aerospace, Automotive & Propulsion",
    status: "Planned",
    icon: "battery"
  },
  {
    title: "Lightweight UAV Structural Design and Analysis",
    description: "Lightweight UAV airframe design using composite and 3D-printed parts, sized through FEA for flight and landing loads at minimum mass.",
    techUsed: "SolidWorks, ANSYS, FEA Simulation, Composite Materials",
    category: "Aerospace, Automotive & Propulsion",
    status: "Planned",
    icon: "drone"
  },

  // ───────────── Additive Manufacturing, Materials & Quality ─────────────
  {
    title: "Metal Additive Manufacturing Process Optimization",
    description: "Process-parameter optimization for metal additive manufacturing: design of experiments on laser power, scan speed and layer thickness to improve part density and surface quality.",
    techUsed: "Additive Manufacturing, Design of Experiments, Materials Science, Python",
    category: "Additive Manufacturing, Materials & Quality",
    status: "Planned",
    icon: "print"
  },
  {
    title: "Composite Material Development and Mechanical Testing",
    description: "Development and mechanical testing of composite materials: fabrication followed by tensile, flexural and impact testing to standard methods, extending earlier hybrid and bio-composite research.",
    techUsed: "Composite Materials, Mechanical Testing, Materials Science",
    category: "Additive Manufacturing, Materials & Quality",
    status: "Planned",
    icon: "vial"
  },
  {
    title: "AI-Based Automated Quality Inspection",
    description: "Automated visual quality inspection that uses deep learning to detect surface defects on manufactured parts in real time.",
    techUsed: "Python, YOLO, OpenCV, Computer Vision, Quality Engineering",
    category: "Additive Manufacturing, Materials & Quality",
    status: "Planned",
    icon: "vision"
  }
];

export const certificationsData: Certification[] = [
  {
    title: "Google Project Management",
    issuer: "Google / Coursera",
    issuedDate: "2024",
    link: "https://www.coursera.org/professional-certificates/google-project-management",
    iconName: "google"
  },
  {
    title: "Business Analysis and Process Management",
    issuer: "Coursera",
    issuedDate: "2024",
    link: "https://www.coursera.org",
    iconName: "coursera"
  },
  {
    title: "MATLAB and Control Concepts",
    issuer: "MathWorks",
    issuedDate: "2024",
    link: "https://www.mathworks.com",
    iconName: "matlab"
  },
  {
    title: "KUKA Robotics Workshop",
    issuer: "KUKA Robotics",
    issuedDate: "2024",
    link: "#",
    iconName: "robot"
  },
  {
    title: "Two-Day International Workshop on IC Engines and Electric Vehicles",
    issuer: "International Workshop",
    issuedDate: "2023",
    link: "#",
    iconName: "workshop"
  },
  {
    title: "Drone Technology Workshop",
    issuer: "Workshop",
    issuedDate: "2023",
    link: "#",
    iconName: "drone"
  }
];

export const contactMeData: ContactMe = {
  profilePicture: { url: process.env.PUBLIC_URL + "/profile.jpg" },
  name: "GHOWARTHAN KARUNANIDHI",
  title: "Robotics & Autonomous Systems Engineer",
  summary: "Currently pursuing M.S. in Robotics & Autonomous Systems at Arizona State University (Tempe, AZ). Former Manufacturing Engineer at Doosan Bobcat. Open to Summer 2027 Engineering Internships in Manufacturing, Robotics, Automation, and Supply Chain.",
  companyUniversity: "Arizona State University | Ex-Doosan Bobcat",
  linkedinLink: "https://www.linkedin.com/in/ghowarthan-k-5902a4284",
  email: "kghowarthan@gmail.com",
  phoneNumber: "+1 602 649 7117"
};

export const skillsData: Skill[] = [
  // Robotics & Autonomous Systems
  { name: "ROS 2", category: "Robotics & Autonomous Systems", description: "Robot Operating System for modular autonomy", icon: "SiRos" },
  { name: "Isaac Sim & Isaac Lab", category: "Robotics & Autonomous Systems", description: "NVIDIA robotics simulation and RL training", icon: "SiNvidia" },
  { name: "RViz", category: "Robotics & Autonomous Systems", description: "3D visualization tool for robotics sensor data", icon: "SiRviz" },
  { name: "Gazebo", category: "Robotics & Autonomous Systems", description: "Multi-robot physics simulation environment", icon: "SiGazebo" },
  { name: "KUKA Robotics", category: "Robotics & Autonomous Systems", description: "Industrial robot programming & operation", icon: "FaRobot" },
  { name: "Autonomous Systems", category: "Robotics & Autonomous Systems", description: "GNC, motion planning, and control architectures", icon: "FaBrain" },

  // CAD, FEA & Simulation
  { name: "SolidWorks", category: "CAD, FEA & Simulation", description: "3D CAD modeling, assembly fixtures & trolleys", icon: "SiSolidworks" },
  { name: "ANSYS", category: "CAD, FEA & Simulation", description: "Finite Element Analysis (FEA) & structural simulation", icon: "SiAnsys" },
  { name: "CATIA", category: "CAD, FEA & Simulation", description: "Automotive surface modeling and structural design", icon: "FaDraftingCompass" },
  { name: "Creo", category: "CAD, FEA & Simulation", description: "Parametric CAD and process routing definition", icon: "FaDraftingCompass" },
  { name: "Fusion 360", category: "CAD, FEA & Simulation", description: "Cloud CAD/CAM and generative design", icon: "SiAutodesk" },

  // Programming & Software
  { name: "Python", category: "Programming & Software", description: "Robotics, ML modeling, scripting & data analysis", icon: "FaPython" },
  { name: "C / C++", category: "Programming & Software", description: "Embedded systems, ROS nodes & performance computing", icon: "SiCplusplus" },
  { name: "MATLAB & Simulink", category: "Programming & Software", description: "Mathematical modeling, control systems & analysis", icon: "SiMathworks" },
  { name: "Linux (Ubuntu)", category: "Programming & Software", description: "Core OS for robotics development & deployment", icon: "FaLinux" },
  { name: "LabVIEW", category: "Programming & Software", description: "Instrument control and data acquisition", icon: "FaTools" },
  { name: "Git & GitHub", category: "Programming & Software", description: "Distributed version control and CI/CD", icon: "FaGitAlt" },

  // Manufacturing & Industrial Engineering
  { name: "EBOM to MBOM", category: "Manufacturing & Industrial Engineering", description: "Engineering to Manufacturing Bill of Materials", icon: "FaCogs" },
  { name: "Process Routing & PFD", category: "Manufacturing & Industrial Engineering", description: "Process Flow Diagrams and line routing", icon: "FaMap" },
  { name: "SOP & SWI", category: "Manufacturing & Industrial Engineering", description: "Standard Operating Procedures & Work Instructions", icon: "FaFileAlt" },
  { name: "PFMEA & Control Plans", category: "Manufacturing & Industrial Engineering", description: "Process Failure Mode and Effects Analysis", icon: "FaClipboardCheck" },
  { name: "First Article Inspection (FAI)", category: "Manufacturing & Industrial Engineering", description: "Quality validation and ECN change management", icon: "FaCheckCircle" },
  { name: "Lean, Kaizen & 5S", category: "Manufacturing & Industrial Engineering", description: "Continuous improvement and cycle time reduction", icon: "FaChartLine" },
  { name: "3D Printing & Prototyping", category: "Manufacturing & Industrial Engineering", description: "Rapid prototyping and additive manufacturing", icon: "FaPrint" },

  // Leadership & Management
  { name: "Project Management", category: "Leadership & Soft Skills", description: "Certified Google Project Management & Agile execution", icon: "FaTasks" },
  { name: "Operations & Line Setup", category: "Leadership & Soft Skills", description: "Greenfield line setup, vendor coordination & tooling", icon: "FaIndustry" },
  { name: "Technical Communication", category: "Leadership & Soft Skills", description: "Cross-functional engineering leadership & reporting", icon: "FaComments" },
  { name: "Event Coordination", category: "Leadership & Soft Skills", description: "PECMACT backend operations & Mechanical Symposium", icon: "FaUsers" }
];
