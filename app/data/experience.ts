// Career section, newest first. Each entry shows the organization's logo,
// the role, a "company | location | dates" line, and a few bullet points.
//
// Adding logos: save a square PNG/SVG (about 128 px) in public/images/logos/
// and set `logo`, e.g. "/images/logos/tesla.png". Until then the entry shows
// a tile with the organization's initials.

export type CareerEntry = {
  title: string;
  organization: string;
  url?: string;
  logo: string | null;
  /** Short text for the placeholder tile when there is no logo yet. */
  initials: string;
  location: string;
  flag: string;
  date: string;
  bullets: string[];
};

export const timeline: CareerEntry[] = [
  {
    title: "Undergraduate Researcher",
    organization: "UBC Robotics and Control Lab",
    url: "https://rcl.ece.ubc.ca/overview/",
    logo: "/images/logos/rcl.png",
    initials: "RCL",
    location: "Vancouver, BC",
    flag: "🇨🇦",
    date: "May 2026 – Now",
    bullets: [
      "Developing an ultrasound-guided augmented reality system for transoral robotic surgery (TORS), supervised by Prof. Tim Salcudean.",
      "Prototyping a hybrid tracking method that combines infrared and ChArUco markers to improve registration accuracy.",
      "Investigating tool-tip localization on the da Vinci Xi for real-time tool tracking in AR.",
    ],
  },
  {
    title: "Clinical Research Assistant",
    organization: "Vancouver General Hospital",
    url: "https://www.vch.ca/",
    logo: "/images/logos/vgh.png",
    initials: "VGH",
    location: "Vancouver, BC",
    flag: "🇨🇦",
    date: "May 2026 – Aug 2026",
    bullets: [
      "Implemented infrared tracker-to-robot, robot hand-eye and camera intrinsic calibrations to overlay ultrasound on the endoscope view.",
      "Collected da Vinci Xi clinical data in operating rooms for TORS research, supervised by Prof. Eitan Prisman.",
    ],
  },
  {
    title: "Vision Hardware Intern",
    organization: "Tesla",
    url: "https://www.tesla.com/",
    logo: "/images/logos/tesla.png",
    initials: "T",
    location: "Fremont, California",
    flag: "🇺🇸",
    date: "May 2025 – Jan 2026",
    bullets: [
      "Designed and built a chamber test that reproduces Autopilot forward-camera vision occlusion failures.",
      "Developed an image pipeline that quantifies light scatter from camera occlusion using an LED board, OpenCV and point spread function analysis.",
      "Built a PyTest automation framework with CAN-enabled Teensy microcontrollers and NI-DAQ hardware, increasing test throughput by 75%.",
      "Delivered test data that drove design changes now in production on Model Y and Cybercab.",
    ],
  },
  {
    title: "HAICU Instrumentation Intern",
    organization: "TRIUMF",
    url: "https://www.triumf.ca/",
    logo: "/images/logos/triumf.png",
    initials: "TRI",
    location: "Vancouver, BC",
    flag: "🇨🇦",
    date: "Jan 2024 – Apr 2024",
    bullets: [
      "Designed and fabricated a vacuum chamber operating at –70 °C for the HAICU antihydrogen experiment.",
      "Designed a glycol coolant recirculation system for multistage Peltier modules.",
      "Built an Arduino (C++) thermal control and DAQ system that ran 10 days of continuous testing without intervention.",
    ],
  },
  {
    title: "Powertrain Division Lead",
    organization: "UBC Supermileage",
    url: "https://www.supermileage.ca/",
    logo: "/images/logos/supermileage.png",
    initials: "SM",
    location: "Vancouver, BC",
    flag: "🇨🇦",
    date: "Aug 2023 – May 2026",
    bullets: [
      "Led a team of 16 students developing a hydrogen fuel cell prototype vehicle for Shell Eco-marathon Americas.",
      "Coordinated annual recruitment, managed budgeting and procurement, and maintained safety documentation.",
    ],
  },
];
