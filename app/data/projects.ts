// Every project on the site lives in this file. The homepage cards and the
// /projects/<slug> detail pages are both generated from it.
//
// Adding photos: put image files in public/images/projects/ and set `image`
// (the cover used on the card and at the top of the page) or a gallery item's
// `src` to the file path, e.g. "/images/projects/tesla-haze-chamber.jpg".
// Anything left as null shows a labelled placeholder instead.

export type ProjectLink = { label: string; href: string };

export type GalleryItem = {
  src: string | null;
  caption: string;
};

export type ProjectSection = {
  heading: string;
  body?: string;
  bullets?: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: "Research" | "Industry" | "Capstone" | "Coursework" | "Design Team" | "Personal";
  date: string;
  role: string;
  /** One or two sentences for the homepage card. */
  description: string;
  tags: string[];
  /** Cover photo, or null for a placeholder. */
  image: string | null;
  overview: string;
  sections: ProjectSection[];
  tools: string[];
  links: ProjectLink[];
  gallery: GalleryItem[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "ar-ultrasound-robotic-surgery",
    title: "AR Ultrasound Guidance for Robotic Surgery",
    category: "Research",
    date: "May 2026 – Present",
    role: "Undergraduate Researcher · UBC Robotics and Control Lab & Vancouver General Hospital",
    description:
      "Calibrating a da Vinci Xi surgical robot, an infrared tracker and an endoscope camera so live ultrasound can be overlaid on the surgeon's view during transoral robotic surgery.",
    tags: ["Medical Robotics", "Calibration", "Computer Vision"],
    image: null,
    overview:
      "In transoral robotic surgery (TORS), surgeons operate through the mouth with a da Vinci robot and see the anatomy only through its endoscope. Tumour margins and blood vessels sit below the tissue surface, out of view. Our group is building an augmented reality system that shows robot-held intraoperative ultrasound inside the endoscope view, so the surgeon sees what lies under the surface in the right place. I work on the calibration chain that makes the overlay line up, supervised by Prof. Tim Salcudean and Prof. Eitan Prisman.",
    sections: [
      {
        heading: "The calibration chain",
        body:
          "An ultrasound pixel only lands in the right spot on the endoscope image if every link between the devices is known. I implemented each stage as a tested Python package:",
        bullets: [
          "Camera intrinsics for the endoscope, fitted from checkerboard images with OpenCV.",
          "Hand-eye calibration between the robot's endoscope arm (ECM) and its camera, with a frame picker for choosing sharp, well-spread poses from recorded video.",
          "Registration between the NDI Polaris infrared tracker and the robot base using AX = YB solvers. A full solver estimates both rigid transforms, and a position-only variant handles noisy marker orientation. Both reject pose sets that cannot be solved.",
          "Reprojection tools that push tracked points through the whole chain into image pixels, so the error can be measured rather than eyeballed.",
        ],
      },
      {
        heading: "Data collection and live overlay",
        body:
          "I built a synchronized collector that records NDI tracker poses, endoscope video and ultrasound video with per-frame timestamps from a single GUI. A live overlay script then combines the streams in real time and includes a hardware-free demo mode for development away from the robot. I also collected da Vinci Xi clinical data in operating rooms at Vancouver General Hospital.",
      },
      {
        heading: "Outcome",
        body:
          "The work was presented as an abstract, “AR-Assisted Visualization of Robot-Controlled Ultrasound for Transoral Robotic Surgery,” at the 2026 UBC Department of Surgery Chung Research Day. I am now improving registration accuracy with a hybrid tracking approach and investigating tool-tip localization on the da Vinci Xi.",
      },
    ],
    tools: ["Python", "OpenCV", "NumPy", "SciPy", "NDI Polaris", "da Vinci Xi", "Qt"],
    links: [
      { label: "Robot calibration code", href: "https://github.com/traystrays/NDI_robot_calibration" },
      { label: "Hand-eye calibration code", href: "https://github.com/traystrays/hand-eye-calibration" },
      { label: "NDI video logger", href: "https://github.com/traystrays/ndi_video_logger_gui" },
    ],
    gallery: [
      { src: null, caption: "Live ultrasound overlay GUI" },
      { src: null, caption: "da Vinci Xi set-up with the NDI tracker" },
    ],
  },
  {
    slug: "rl-watercraft",
    title: "Reinforcement Learning for an Underactuated Watercraft",
    category: "Capstone",
    date: "Jan 2026 – Present",
    role: "Engineering Physics Capstone · Team project",
    description:
      "Training navigation policies for a small twin-motor boat in Gazebo, then running them on the real boat with overhead ArUco tracking and an ESP32 radio link.",
    tags: ["Reinforcement Learning", "ROS / Gazebo", "Sim-to-Real"],
    image: null,
    overview:
      "An underactuated boat cannot move sideways. It has to steer and drift its way to a goal on water that keeps pushing it around, which makes it a good testbed for learned control. Our capstone team built the full loop: a simulated pool in Gazebo, a Gym environment for training, and a real boat that runs the trained policy.",
    sections: [
      {
        heading: "Simulation and training",
        bullets: [
          "Gazebo world with hydrodynamics and wave plugins from the open-source VRX project, wrapped as an OpenAI Gym environment.",
          "Trained policies with Proximal Policy Optimization and a cross-entropy method, with reward shaping for random goals and penalties for spinning.",
          "Config-driven training, evaluation and plotting, with every run saving its settings, checkpoints and metrics for comparison.",
        ],
      },
      {
        heading: "Running it on the real boat",
        body:
          "An overhead camera tracks ArUco markers on the boat and at the pool corners to estimate pose. A laptop runs the exported policy and sends motor commands over serial to an ESP32 transmitter, which relays them wirelessly to an ESP32 receiver on the boat. The motors stop automatically if the marker is lost, and a dry-run mode tracks and displays commands without driving the motors.",
      },
      {
        heading: "My contributions",
        body:
          "I worked on camera calibration and ArUco tracking, the ESP32 communication link, and the sim-to-real deployment path. I also restructured the codebase into a single installable package with JSON configs and argument-free commands, so teammates could train, evaluate and deploy consistently.",
      },
    ],
    tools: ["Python", "PyTorch", "ROS Noetic", "Gazebo", "OpenAI Gym", "OpenCV (ArUco)", "ESP32", "PlatformIO"],
    links: [{ label: "Team repository", href: "https://github.com/cmacp33/RL_Watercraft" }],
    gallery: [
      { src: null, caption: "The boat in the pool" },
      { src: null, caption: "Gazebo simulation" },
    ],
  },
  {
    slug: "self-driving-simulation",
    title: "Autonomous Driving in Simulation",
    category: "Coursework",
    date: "Sept – Dec 2024",
    role: "ENPH 353 · Machine Learning Project Course",
    description:
      "A vision-based robot car in ROS and Gazebo that drives a course, avoids obstacles and reads clue boards with a CNN trained on synthetic data.",
    tags: ["Machine Learning", "ROS / Gazebo", "Computer Vision"],
    image: null,
    overview:
      "The challenge was to build an autonomous agent that drives through a simulated town in Gazebo, avoids obstacles and pedestrians, and reads clue boards placed along the route. The project was built with ROS and modelled the robot in URDF. I was responsible for clue board reading.",
    sections: [
      {
        heading: "Finding the boards",
        body:
          "HSV colour thresholding isolates the blue board, and the largest four-sided contour gives its corners. A perspective transform then flattens the message area so each character can be segmented. I first tried SIFT feature matching on the board logo, but it found too few matches at long range and was more expensive than colour thresholding with contour detection, so I switched.",
      },
      {
        heading: "Training the CNN",
        body:
          "I built a synthetic data pipeline that generated more than 20,000 augmented character images with blur, noise, lighting changes, resolution loss and geometric distortion. I mixed these with robot-captured characters and trained a compact TensorFlow/Keras CNN that runs in real time.",
      },
      {
        heading: "Driving",
        body:
          "For navigation, we trained an imitation learning model on expert trajectories from manual driving. Time-synchronized camera images, control inputs and action labels were recorded in ROS bags.",
      },
    ],
    tools: ["Python", "ROS", "Gazebo", "TensorFlow / Keras", "OpenCV", "URDF"],
    links: [],
    gallery: [
      { src: null, caption: "Robot's view with the blue mask" },
      { src: null, caption: "Perspective-corrected clue board" },
    ],
  },
  {
    slug: "triumf-sipm-vacuum-chamber",
    title: "Cold Vacuum Chamber for Antimatter Detection",
    category: "Industry",
    date: "Jan – Apr 2024",
    role: "HAICU Instrumentation Intern · TRIUMF, Vancouver",
    description:
      "A Peltier-cooled vacuum chamber that holds a silicon photomultiplier at –70 °C for the HAICU antihydrogen experiment, plus a 10-day automated test station.",
    tags: ["Mechanical Design", "Thermal", "Instrumentation"],
    image: null,
    overview:
      "HAICU is a TRIUMF research initiative developing quantum sensing techniques for high-precision measurements of antihydrogen. Detecting the faint single-photon signals involved requires silicon photomultipliers (SiPMs) held at very low temperatures, inside vacuum, in a tight space. I designed and built the auxiliary vacuum chamber that houses the detector.",
    sections: [
      {
        heading: "Chamber design",
        bullets: [
          "Designed and fabricated a high-precision vacuum chamber that houses a SiPM photodetector at –70 °C, with feedthrough ports for signals and a bellow to absorb misalignment.",
          "Cooled the detector with a multi-stage Peltier stack, using a compact glycol-cooled U-channel heat-sink insert and an external coolant recirculation system to remove heat from the hot side.",
          "Characterized high-strength, low-thermal-conductivity materials (PEEK and G10) to isolate the hot and cold sides, and tuned Peltier compression within the constrained form factor.",
        ],
      },
      {
        heading: "Validation",
        body:
          "I designed and built a coolant recirculation test station with heat exchangers and a reservoir to check temperature performance and coolant corrosion. Arduino and Phidgets controllers in C/C++ handled safety interlocks and data logging, and the automated system ran 10 days of continuous testing without intervention. I then assembled the chamber and tested it under vacuum with live feedthrough signals.",
      },
    ],
    tools: ["CAD & engineering drawings", "Arduino", "Phidgets", "C/C++", "Peltier modules", "Vacuum hardware"],
    links: [],
    gallery: [
      { src: null, caption: "Engineering drawing of the chamber" },
      { src: null, caption: "Recirculation test station" },
    ],
  },
  {
    slug: "fuel-cell-vehicle",
    title: "Hydrogen Fuel Cell Prototype Vehicle",
    category: "Design Team",
    date: "Sept 2023 – May 2026",
    role: "Powertrain Division Lead · UBC Supermileage",
    description:
      "Designing the hydrogen flow and fuel cell system for an ultra-efficient prototype car competing at Shell Eco-marathon Americas, and leading the 16-person powertrain team.",
    tags: ["Fuel Cells", "Systems Design", "Leadership"],
    image: null,
    overview:
      "UBC Supermileage builds ultra-efficient vehicles for the Shell Eco-marathon Americas. I led the powertrain division of 16 students on a hydrogen fuel cell prototype, working with both an off-the-shelf fuel cell and a custom stack designed by the team.",
    sections: [
      {
        heading: "Hydrogen flow system",
        body:
          "I was responsible for designing, integrating and verifying the full hydrogen flow and controls architecture. That included selecting compatible tubing, seals and fittings across compression, NPT and BSPP standards.",
      },
      {
        heading: "Custom fuel cell design",
        bullets: [
          "Built a stack architecture calculator that models current and power density, polarization behaviour and reactant consumption to compare designs. The current iteration produces about 35% more power output.",
          "Designed a hydrogen recirculation system and control logic, weighing recovered hydrogen against pump energy to improve overall efficiency.",
          "Validated custom seal profiles with FEA and physical testing, and tested coated plate materials for better corrosion resistance, lower cost and stronger structure.",
        ],
      },
      {
        heading: "Leading the team",
        body:
          "Beyond the engineering, I coordinated annual recruitment, managed the division's budget and procurement, and maintained workplace safety documentation.",
      },
    ],
    tools: ["SolidWorks", "Ansys FEA", "Excel modelling", "Hydrogen fittings & controls"],
    links: [],
    gallery: [
      { src: null, caption: "Hydrogen flow system" },
      { src: null, caption: "The team at Shell Eco-marathon" },
    ],
  },
  {
    slug: "burger-stacking-robots",
    title: "Cooperative Burger-Stacking Robots",
    category: "Coursework",
    date: "May – Aug 2024",
    role: "ENPH 253 · Autonomous Robot Competition",
    description:
      "Two autonomous robots that follow lines, pick up ingredients and stack burgers together, coordinating over ESP32 wireless.",
    tags: ["Mechatronics", "Embedded", "Fabrication"],
    image: null,
    overview:
      "ENPH 253 is the Engineering Physics summer robot competition. Our team designed and built two fully autonomous robots that work together in a kitchen-themed arena to assemble burgers from separate ingredient stations.",
    sections: [
      {
        heading: "Mechanical design",
        body:
          "Each robot has two translational and one rotational degree of freedom. Parts were made by 3D printing, laser cutting and waterjet cutting. I designed and prototyped a single servo-driven claw that picks up and releases ingredients precisely.",
      },
      {
        heading: "Electronics and control",
        body:
          "An STM32 runs real-time control with reflectance sensors for line following, homing switches and PWM motor control through H-bridges. ESP32 boards handle communication between the two robots so they can take turns at shared stations.",
      },
    ],
    tools: ["C/C++", "STM32", "ESP32", "SolidWorks", "3D printing", "Laser & waterjet cutting"],
    links: [],
    gallery: [
      { src: null, caption: "Both robots on the competition table" },
      { src: null, caption: "Servo-driven claw" },
    ],
  },
];

// Write-ups that are kept for reference but not shown on the site.
// Move an entry back into `projects` above to publish it again.
export const archivedProjects: Project[] = [
  {
    slug: "hybrid-tracking",
    title: "Hybrid Infrared and ChArUco Tracking",
    category: "Research",
    date: "Oct 2026 – Present",
    role: "Undergraduate Researcher · UBC Robotics and Control Lab",
    description:
      "Combining an infrared tracker with 3D-printed ChArUco boards to measure, in pixels, how far a surgical AR overlay drifts, and to correct it.",
    tags: ["Computer Vision", "3D Printing", "Registration"],
    image: null,
    overview:
      "Infrared trackers are accurate, but after chaining them through several calibrations it is hard to see where an AR overlay goes wrong. ChArUco boards give the endoscope camera dozens of uniquely identified corners in every frame. By attaching a ChArUco board rigidly to an infrared marker, the same physical corners can be located twice: once by the camera, and once by projecting the tracked pose through the calibration chain. The gap between the two is a direct, per-pixel measure of system error.",
    sections: [
      {
        heading: "3D-printed calibration targets",
        body:
          "I forked an open-source parametric OpenSCAD ChArUco generator and reworked it for small surgical targets. It now produces a whole board in one piece with independent row and column control, prints in two colours on a Bambu printer, and includes a mounting post that fixes the board to the NDI marker.",
      },
      {
        heading: "Reprojection pipeline",
        bullets: [
          "Detects ChArUco corners at subpixel precision in the recorded endoscope video.",
          "Reprojects the same corners from the NDI pose through the tracker-to-robot, hand-eye and intrinsic calibrations.",
          "Matches the two sets of corners by ID and reports signed residuals, mean, RMSE, median, 95th percentile and maximum error, along with annotated preview images.",
          "Handles recording synchronization and static-pose checks, and transfers a correction between board placements, including frames where the board is partly obscured.",
        ],
      },
      {
        heading: "Why it matters",
        body:
          "The pipeline turns calibration from a one-off fit into something that can be measured and debugged. It shows which link in the chain contributes the most error and gives a path to improving overlay accuracy for the surgical AR system.",
      },
    ],
    tools: ["Python", "OpenCV (ArUco/ChArUco)", "NumPy", "OpenSCAD", "Bambu Studio", "uv"],
    links: [
      { label: "Hybrid tracking code", href: "https://github.com/traystrays/Robotic-Hybrid-Tracking" },
      { label: "3D-printed ChArUco generator", href: "https://github.com/traystrays/3d_printed_charuco" },
    ],
    gallery: [
      { src: null, caption: "Two-colour printed ChArUco board on the NDI mount" },
      { src: null, caption: "Detected (green) vs reprojected (red) corners" },
    ],
  },
  {
    slug: "tesla-camera-haze",
    title: "Forward-Camera Haze Test System",
    category: "Industry",
    date: "May 2025 – Jan 2026",
    role: "Vision Hardware Intern · Tesla, Fremont CA",
    description:
      "An automated environmental chamber test that reproduces windshield haze in front of the Autopilot camera, plus an image pipeline that turns haze into a number.",
    tags: ["Test Automation", "Computer Vision", "Embedded"],
    image: null,
    overview:
      "Plastic trim inside a car slowly off-gasses and can leave a white haze on the inside of the windshield, right in front of the forward-facing cameras. That haze degrades camera vision and can cause Autopilot disengagements. I designed and built a test that reproduces the failure on demand, and an analysis pipeline that measures it, so design changes could be compared with data.",
    sections: [
      {
        heading: "Solar radiation chamber",
        bullets: [
          "Built a solar radiation test inside an environmental chamber using HID solar lamps, humidifiers, five humidity sensors and eight thermocouples, with test fixtures designed in CATIA on 80/20 framing.",
          "Designed a CAN-based data acquisition architecture with Teensy firmware in C++, PCAN tools and NI-DAQ relay actuation, with ferrite beads and shielding to manage EMI inside the chamber.",
          "Owned the test profile, using CAN-based HVAC and cabin state control to precondition the vehicle and hold cabin dewpoint precisely.",
        ],
      },
      {
        heading: "Closed-loop automation",
        body:
          "A Python (PyTest) framework runs four control loops, for humidity, temperature, haze formation and overheating protection. A USB camera watches the camera pocket and tracks haze growth against high-contrast reference stickers, while a software temperature watchdog halts the test if limits are exceeded. Automating the test increased throughput by 75%.",
      },
      {
        heading: "Measuring haze",
        body:
          "After each test, an LED board is photographed through the windshield in RAW across the camera's integration-time range. The pipeline localizes each LED, fits its point spread function and integrates scattered energy, then correlates the result against hazemeter readings. This produces a comparable numeric haze metric with spatial heatmaps.",
      },
      {
        heading: "Impact",
        body:
          "The test data justified a $170k/week production decision on windshield coating and validated new forward camera pocket designs for Model Y and Cybercab.",
      },
    ],
    tools: ["Python", "PyTest", "OpenCV", "C++", "Teensy", "CAN / PCAN", "NI-DAQ", "CATIA"],
    links: [],
    gallery: [
      { src: null, caption: "Chamber set-up (public, illustrative photo)" },
      { src: null, caption: "Hardware diagram" },
    ],
    note:
      "This page describes only publicly shareable information and my own work. Figures are illustrative and contain no confidential Tesla data.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
