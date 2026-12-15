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

export type ProjectVideo = {
  /** Video file in public/videos/, e.g. "/videos/qarm-ibvs.mp4" (H.264 MP4). */
  src: string;
  /** Still image shown before the video starts. */
  poster?: string;
  /** Short description for screen readers. */
  label: string;
  /** Short caption shown under the video, e.g. "Arm view". */
  caption?: string;
};

export type ProjectFigure = {
  /** Image in public/images/projects/, shown at its own shape (not cropped). */
  src: string;
  caption: string;
};

export type ProjectSection = {
  heading: string;
  /** One paragraph, or a list of paragraphs. */
  body?: string | string[];
  bullets?: string[];
  /** An image shown after the text of this section. */
  figure?: ProjectFigure;
  /**
   * Videos that play inline under this section, shown side by side.
   * A video whose file is not in public/ yet is skipped.
   */
  videos?: ProjectVideo[];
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
  /**
   * Write-ups shown as a call-out near the top of the project page, e.g.
   * "Check out my thesis here." Either a full https:// link (e.g. a Google
   * Drive share link), or a PDF in public/documents/. For a PDF, the line shows
   * as "coming soon" until the file exists.
   */
  documents?: { lead: string; href: string }[];
  gallery: GalleryItem[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "ar-ultrasound-robotic-surgery",
    title: "AR Ultrasound Guidance on the da Vinci Si Robot",
    category: "Research",
    date: "May 2026 – Present",
    role: "Undergraduate Thesis (CPEN 499A) · UBC Robotics and Control Laboratory & Vancouver General Hospital",
    description:
      "Building an augmented reality system that provides accurate ultrasound image guidance during transoral robotic surgery. This project is my undergraduate thesis (CPEN 499A).",
    tags: ["Medical Robotics", "Augmented Reality", "Computer Vision"],
    image: "/images/projects/ar-system-overview.jpg",
    overview:
      "Transoral robotic surgery (TORS) is a minimally invasive procedure for removing oropharyngeal tumours using a surgical robot. It avoids large open incisions and allows faster recovery. However, TORS is challenging because it is performed in a narrow space where the surgeon cannot see critical structures, such as tumour margins and nearby blood vessels, hidden beneath the tissue surface. Performing transcervical ultrasound during surgery can help the surgeon “see” these subsurface structures!",
    sections: [
      {
        heading: "The system",
        body: [
          "I am building a system that (1) overlays ultrasound at its in-situ position on the surgical camera view and (2) lets the surgeon manipulate the ultrasound probe using a robot arm.",
          "Registration is critical for accurate image guidance, and adding an NDI optical tracker to the system makes it possible. I explore and compare two ways to register the system together: a classic calibration method and a hybrid calibration method.",
        ],
      },
      {
        heading: "Robotic pick-up probe",
        body: "I adapted a hand-held ultrasound probe so it can be held by a robot arm and tracked by the optical tracker.",
        figure: {
          src: "/images/projects/ar-probe.jpg",
          caption: "The ultrasound probe, held by the robot arm and fitted with optical tracking markers.",
        },
      },
      {
        heading: "Classic calibration method",
        body: "This method includes camera intrinsic calibration, hand-eye calibration and optical tracker-to-robot-base calibration. Classic $AX = XB$ registration was performed for the hand-eye and tracker-to-robot-base calibrations, but the results were not ideal. Switching to $AX = YB$, and to a position-only $AX = YB$, improved the results substantially.",
      },
      {
        heading: "Hybrid calibration method",
        body: [
          "Because the results from the classic calibration method were not ideal, I developed a novel hybrid calibration target that combines a ChArUco board with an NDI marker. The target is 3D printed in two colours.",
          "First, I used this board to correct the classic calibration registrations:",
        ],
        figure: {
          src: "/images/projects/ar-hybrid-correction.jpg",
          caption: "Correcting the classic calibration with the hybrid target: the error dropped from 146 px to 13 px RMSE.",
        },
      },
      {
        heading: "Calibrating with the hybrid target alone",
        body: "Then, I worked towards a system calibration that replaces the classic calibration registration completely and uses only the hybrid calibration target. After fitting and reprojecting it on several different board positions, the results are as follows:",
        figure: {
          src: "/images/projects/ar-hybrid-only.jpg",
          caption: "Calibration from the hybrid target alone, checked on a different board position: 4.3 px RMSE.",
        },
      },
      {
        heading: "Results",
        figure: {
          src: "/images/projects/ar-results.jpg",
          caption: "The ultrasound slice (yellow outline) drawn in place on a phantom in the surgical camera view (left), next to the live ultrasound image (right).",
        },
      },
    ],
    tools: ["Python", "OpenCV (ChArUco)", "NumPy", "SciPy", "OpenSCAD", "NDI Polaris", "da Vinci Si & Xi", "PLUS fCal", "MATLAB", "Qt"],
    links: [
      { label: "Calibration & live overlay code", href: "https://github.com/traystrays/NDI_robot_calibration" },
      { label: "Hybrid tracking code", href: "https://github.com/traystrays/Robotic-Hybrid-Tracking" },
      { label: "Hand-eye calibration code", href: "https://github.com/traystrays/hand-eye-calibration" },
      { label: "Printable calibration board", href: "https://github.com/traystrays/3d_printed_charuco" },
      { label: "NDI video logger", href: "https://github.com/traystrays/ndi_video_logger_gui" },
    ],
    documents: [{ lead: "Check out my thesis for more details on this project", href: "/documents/cpen499-thesis.pdf" }],
    gallery: [],
  },
  {
    slug: "rl-watercraft",
    title: "Reinforcement Learning for an Underactuated Watercraft",
    category: "Capstone",
    date: "Sep 2026 – Present",
    role: "Engineering Physics Capstone (Project 2654) · Team of 3 · Vision, RL training and sim-to-real deployment",
    description:
      "Teaching a small twin-motor catamaran to drive itself to a goal. I built the camera tracking, trained the navigation policy in Gazebo and ran it on the real boat.",
    tags: ["Reinforcement Learning", "Sim-to-Real", "Computer Vision"],
    image: "/images/projects/rl-watercraft.jpg",
    overview:
      "An underactuated vehicle has fewer actuators than directions it can move in. Our catamaran has two motors at the back and no way to push itself sideways, so to reach a point it has to turn, drive and drift, while the water keeps moving it after every command. A controller for that is hard to tune by hand, which makes it a good testbed for reinforcement learning: let the boat learn to drive in simulation, then run what it learned on the real boat.",
    sections: [
      {
        heading: "The system",
        body: [
          "Our team of three is building the full loop. My teammates designed and 3D printed the catamaran, which is about 20 cm across, and built its electronics. I built the camera tracking, trained the navigation policy and deployed it on the real boat.",
          "The policy is trained in a Gazebo simulation of the tank and then runs unchanged on the real boat. To make that possible, it sees the same six numbers in both worlds: how far the goal is ahead of and to the left of the boat, the sine and cosine of the heading error, the forward speed and the yaw rate. It outputs a thrust for each motor. In simulation these numbers come from Gazebo. In the real tank they come from an overhead camera, and a laptop sends the motor commands through an ESP32 radio link to the boat.",
        ],
      },
      {
        heading: "Camera tracking and calibration",
        body: "I calibrated the overhead camera with a ChArUco board, then built ArUco tracking that measures the boat's position and heading. My first version hard-coded the tank's size and used a homography from the tank to the image. I reworked it so the tank frame comes from the markers on the tank corners: the origin is the tank centre, the x-axis runs from marker 0 to marker 1, and the y-axis from marker 0 to marker 3. The tracking now keeps working when the camera gets bumped, and on a tank of any size.",
        figure: {
          src: "/images/projects/rl-watercraft-tracking.jpg",
          caption: "Tracking the boat in our test tank. The corner markers define the tank frame, and the marker on the boat gives its position and heading.",
        },
      },
      {
        heading: "Training in simulation",
        body: [
          "I started with a cross-entropy method, then wrote PPO and ported a SAC trainer into the same framework, so all three train and are evaluated the same way.",
          "Most of the work was in the reward, which I tuned by watching what the boat actually learned. A bonus for being near the goal taught it to circle the goal instead of reaching it, so I replaced it with a one-time bonus on arrival. A reward for turning toward the goal let it weave, and it learned to spin on the way, so I added penalties for both. I then made the task stricter: the boat has to stay inside the goal radius for 20 control steps in a row to count as a success.",
          "To narrow the gap between simulation and reality, I imported our catamaran's model, resized the simulated tank to match the real 60 × 120 cm one, fixed the simulator's step timing, and randomised motor imbalance, deadband, delay and sensor noise during training. To train faster, I built an environment that runs 16 tanks, each with its own boat, in one Gazebo instance.",
          "In simulation, SAC reached a fixed goal in 18 of 20 evaluation runs after 30 minutes of training, and PPO reached it in all 20:",
        ],
        figure: {
          src: "/images/projects/rl-watercraft-sim.jpg",
          caption: "PPO in simulation: distance to the goal over 20 evaluation runs. Every run reaches the 8 cm goal radius in about 40 steps (4 s) and stays there.",
        },
      },
      {
        heading: "Running it on the real boat",
        body: "The trained network is exported to a small NumPy file, so the laptop beside the tank runs it without PyTorch. Every control step, the laptop reads the camera, builds the same six observations, runs the policy, scales each output through a per-motor calibration, and sends the commands over serial to an ESP32 transmitter, which relays them to the boat. Failsafes stop the motors if the laptop goes quiet, and a dry-run mode shows the commands without driving the motors.",
        figure: {
          src: "/images/projects/rl-watercraft-real.jpg",
          caption: "The real boat in the tank, seen by the overhead camera with the tracking overlay.",
        },
      },
      {
        heading: "Results so far",
        body: [
          "On its first real run, the boat closed most of the distance to the goal, from about 70 cm to under 10 cm in 16 seconds, but it could not hold its position and the run timed out. The cause is the motors: they stall below a minimum throttle, so the boat cannot move slowly enough to make the small corrections it learned in simulation.",
          "New motors are on the way. Next, we will model the motor deadband in simulation, retrain, and evaluate the policy in a larger tank.",
        ],
        figure: {
          src: "/images/projects/rl-watercraft-real-run.jpg",
          caption: "The first run on the real boat: distance to the goal over time. The boat gets close at about 16 s, then drifts away, and the run times out.",
        },
      },
    ],
    tools: ["Python", "PyTorch", "NumPy", "ROS Noetic", "Gazebo", "OpenAI Gym", "OpenCV (ArUco/ChArUco)", "TensorBoard", "ESP32", "PlatformIO"],
    links: [{ label: "Team repository", href: "https://github.com/cmacp33/RL_Watercraft" }],
    gallery: [],
  },
  {
    slug: "qarm-visual-servoing",
    title: "Camera-Guided Robot Arm",
    category: "Coursework",
    date: "Nov – Dec 2026",
    role: "ELEC 442 Introduction to Robotics · Team project with Kamyar Momeni",
    description:
      "Teaching a robot arm to spot a coloured block with its camera, pick it up and carry it to a drop-off spot, and comparing two ways of guiding it.",
    tags: ["Robotics", "Computer Vision", "ROS 2"],
    image: "/images/projects/qarm-visual-servoing.jpg",
    overview:
      "For our robotics course project, we programmed a small robot arm with a depth camera near its wrist to find a coloured block, pick it up and carry it to a drop-off spot. We compared two classic ways of guiding a robot with a camera: working out where the object is in 3D and moving there, or adjusting continuously until the camera's view lines up with a target picture.",
    sections: [
      {
        heading: "What I did",
        bullets: [
          "Set up the robot's software so the camera, vision and control each run as separate programs that talk to one another.",
          "Calibrated where the camera sits on the arm, to within about 5 mm.",
          "Tuned the colour detection to the lab's lighting so the arm could reliably spot its target.",
          "Built a live web view to watch what the robot sees and record each run.",
        ],
      },
      {
        heading: "IBVS",
        body:
          "Image-based visual servoing: the arm keeps adjusting until the cube sits at a target spot in the camera's view, then makes the final grab once it is too close to see.",
        videos: [
          {
            src: "/videos/qarm-ibvs-arm.mp4",
            poster: "/videos/qarm-ibvs-arm-poster.jpg",
            label: "The robot arm reaching for a red cube on the table and picking it up.",
            caption: "The arm",
          },
          {
            src: "/videos/qarm-ibvs.mp4",
            poster: "/videos/qarm-ibvs-poster.jpg",
            label: "The robot's camera view as it lines up with a red cube, grabs it and carries it to the drop-off spot.",
            caption: "What the robot's camera sees",
          },
        ],
      },
      {
        heading: "PBVS",
        body:
          "Position-based visual servoing: the arm works out where the target is in 3D, moves straight toward it, grabs it and carries it to the drop-off spot.",
        videos: [
          {
            src: "/videos/qarm-pbvs-arm.mp4",
            poster: "/videos/qarm-pbvs-arm-poster.jpg",
            label: "The robot arm picking up a blue target and dropping it in a bin.",
            caption: "The arm",
          },
          {
            src: "/videos/qarm-pbvs.mp4",
            poster: "/videos/qarm-pbvs-poster.jpg",
            label: "The robot's camera view and colour mask as it picks up a blue target and drops it in a bin.",
            caption: "What the robot's camera sees",
          },
        ],
      },
      {
        heading: "What we found",
        body:
          "After tuning, both approaches picked up the block and placed it successfully in all five of their final trials on the real arm. Moving straight to a 3D position gives predictable paths, but any calibration error shifts where the arm goes. Correcting continuously from the camera image fixes sideways errors as the arm moves. The biggest challenge for both was that the camera can't measure depth closer than about 40 cm, so the last few centimetres of every grab are done without seeing the block.",
      },
    ],
    tools: ["Python", "ROS 2", "OpenCV", "Intel RealSense camera", "Quanser QArm"],
    links: [],
    documents: [
      { lead: "Check out our project report", href: "/documents/elec442-qarm-report.pdf" },
      {
        lead: "Check out our presentation",
        href: "https://docs.google.com/presentation/d/1yJV4uUZDlJJU6OwFbtSmoAEq_KmryNCEzKUat8OM6Z8/view?usp=sharing",
      },
    ],
    gallery: [
      {
        src: "/images/projects/qarm-visual-servoing-1.jpg",
        caption: "What the robot sees, and the target it picks out after colour tuning.",
      },
      {
        src: "/images/projects/qarm-visual-servoing-2.jpg",
        caption: "Calibrating the camera with a printed pattern.",
      },
      {
        src: "/images/projects/qarm-visual-servoing-3.jpg",
        caption: "The live view as the arm lines up with the block.",
      },
      {
        src: "/images/projects/qarm-visual-servoing-4.jpg",
        caption: "When the camera briefly loses depth, the arm estimates distance from how big the block looks.",
      },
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
    image: "/images/projects/self-driving-simulation.jpg",
    overview:
      "The challenge was to build a vision-based autonomous robot in ROS that drives through a simulated town in Gazebo, avoids obstacles and pedestrians, and reads clue boards placed along the route. The robot was modelled in URDF. I was responsible for reading the clue boards with a CNN.",
    sections: [
      {
        heading: "Finding the boards",
        body:
          "HSV colour thresholding picks out the blue of the board, and the largest four-sided shape gives its outline and the message area inside it. From the board's corners, a perspective transform flattens the message so each character can be located. I first tried SIFT feature matching on the board's logo, but it found too few matches at long range and cost more to compute than colour thresholding with contour detection, so I switched.",
      },
      {
        heading: "Training the CNN",
        body:
          "I built a synthetic-to-real data pipeline that generated more than 20,000 character images with heavy degradation: blur, noise, lighting changes, resolution loss and distortion. Mixed with characters captured by the robot itself, this data trained a compact TensorFlow/Keras CNN that reached 93% validation accuracy and runs in real time.",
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
      {
        src: "/images/projects/self-driving-simulation-1.jpg",
        caption: "Finding a clue board: the blue mask, the cropped board, and the flattened board split into characters.",
      },
      {
        src: "/images/projects/self-driving-simulation-2.jpg",
        caption: "Training data: an original character, its augmented version and one captured by the robot.",
      },
      {
        src: "/images/projects/self-driving-simulation-3.jpg",
        caption: "The compact CNN that reads each character.",
      },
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
    image: "/images/projects/triumf-sipm-vacuum-chamber.jpg",
    overview:
      "HAICU is a TRIUMF research initiative developing new quantum sensing techniques for high-precision measurements of antimatter, specifically antihydrogen. Inside a vacuum, it traps hydrogen atoms magnetically and launches them in a fountain. Silicon photomultipliers (SiPMs) detect the faint single-photon signals, but only when held at very low temperatures, inside vacuum and in a tight space. I designed and built the auxiliary vacuum chamber that houses the detector.",
    sections: [
      {
        heading: "Chamber design",
        bullets: [
          "Designed and fabricated a high-precision vacuum chamber that houses a SiPM photodetector at –70 °C, with feedthrough ports for signals, a bellow to absorb misalignment and an aluminium support.",
          "Cooled the detector with a multi-stage Peltier stack. A single-channel, glycol-cooled heat-sink insert carries heat away from the hot side to an external coolant recirculation system.",
          "Characterized high-strength, low-thermal-conductivity materials (PEEK and G10) to isolate the hot and cold sides, and tuned Peltier compression within the constrained form factor.",
        ],
      },
      {
        heading: "Validation",
        body:
          "I designed and prototyped a coolant recirculation test station with heat exchangers and a reservoir to verify temperature performance and coolant corrosion, both at –10 °C and at room temperature. Arduino and Phidgets controllers in C/C++ handled safety interlocks and data logging, and the automated system ran 10 days of continuous testing without intervention. I then assembled the chamber and tested it under vacuum with live feedthrough signals.",
      },
    ],
    tools: ["CAD & engineering drawings", "Arduino", "Phidgets", "C/C++", "Peltier modules", "Vacuum hardware"],
    links: [
      { label: "ALPHA, ALPHA-g & HAICU at TRIUMF", href: "https://triumf.ca/research/particle-physics/alpha-alphag-haicu/" },
      {
        label: "HAICU overview (TRIUMF Science Week 2024)",
        href: "https://indico.triumf.ca/event/509/contributions/5631/attachments/4017/5542/HAICU_ScienceWeek2024.pdf",
      },
    ],
    gallery: [
      {
        src: "/images/projects/triumf-sipm-vacuum-chamber-1.jpg",
        caption: "Engineering drawing of the chamber, with the bellow, feedthrough ports and aluminium support.",
      },
      {
        src: "/images/projects/triumf-sipm-vacuum-chamber-2.jpg",
        caption: "The Peltier stack and heat-sink insert: the design and the finished part.",
      },
      {
        src: "/images/projects/triumf-sipm-vacuum-chamber-3.jpg",
        caption: "Recirculation test station with the heat exchanger and coolant reservoir.",
      },
      {
        src: "/images/projects/triumf-sipm-vacuum-chamber-4.jpg",
        caption: "TRIUMF is home to the world's largest cyclotron, underneath these concrete blocks.",
      },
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
    image: "/images/projects/fuel-cell-vehicle.jpg",
    overview:
      "UBC Supermileage builds ultra-efficient vehicles for the Shell Eco-marathon Americas. I led the powertrain division of 16 students on a hydrogen fuel cell prototype, working with both an off-the-shelf fuel cell and a custom stack designed by the team.",
    sections: [
      {
        heading: "Hydrogen flow system",
        body:
          "I was responsible for designing, integrating and verifying the hydrogen flow system and its controls, for both the off-the-shelf fuel cell and the team's custom stack. That included selecting compatible tubing, seals and fittings across compression, NPT and BSPP standards.",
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
    gallery: [],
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
    image: "/images/projects/burger-stacking-robots.jpg",
    overview:
      "ENPH 253 is the Engineering Physics summer robot competition. Our team designed and built two fully autonomous robots that work together in a kitchen-themed arena to assemble burgers from separate ingredient stations.",
    sections: [
      {
        heading: "Mechanical design",
        body:
          "Each robot has two translational and one rotational degree of freedom. Parts were made by 3D printing, laser cutting and waterjet cutting. I designed and prototyped a single servo-driven claw that picks up and releases ingredients precisely.",
        figure: {
          src: "/images/projects/burger-stacking-robots-1.jpg",
          caption: "One of our two robots. The turntable, lead screw and sliding rails give the arm its three degrees of freedom.",
        },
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
