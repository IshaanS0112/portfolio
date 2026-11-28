export const site = {
  name: "Ishaan Singh",
  role: "Backend, AI/ML & cloud engineer",
  school: "B.E. Computer Engineering · Thapar · 2027",
  location: "India",
  url: "https://ishaansingh.vercel.app",
  email: "ishu2004.ind@gmail.com",
  github: "https://github.com/IshaanS0112",
  githubUser: "IshaanS0112",
  linkedin: "https://www.linkedin.com/in/ishaan-singh-4b9667290/",
};

export const experience = [
  {
    org: "VIGIL — Capstone, TIET",
    role: "Software Lead",
    period: "Jan 2026 – Present",
    link: "https://github.com/anmolol117/VIGIL_Capstone",
    summary:
      "Campus vehicle monitoring with three subsystems on one Supabase Postgres database (row-level security everywhere), a web console and two Flutter apps. Team of four; I built all the software.",
    points: [
      "Gate: ESP32 + RFID over 433 MHz LoRa, AES-256-GCM end to end, commit-confirmed ACKs and offline buffering. 0.6 s median tap-to-commit; 0 scans lost in a 2-minute outage.",
      "Road: drone video through YOLO + ByteTrack with motion compensation. Median speed error 3.3 → 0.6 km/h; a database trigger alerts the 3 nearest on-duty guards in 0.23 s median.",
      "Lot: ORB + RANSAC homography and bay debounce on a 165-bay demo lot. Privacy by design: no number plates read, gate and camera data never joined.",
    ],
    stack: ["Python", "YOLO", "Flutter", "Supabase", "ESP32", "LoRa"],
  },
];

export const openSource = [
  {
    title: "agones-dev/agones #4840",
    body: "Upgrade golangci-lint to v2.15.0 in Google's Kubernetes game-server project.",
    status: "Under review",
    link: "https://github.com/agones-dev/agones/pull/4840",
  },
];

export const leadership = [
  {
    role: "Joint Secretary, Thapar Amateur Astronomers Society",
    period: "Aug 2023 – Jul 2026",
    body: "Led a 20-member core team and 100+ first-years. Ran Eureka for 1,000+ students and Aakaashganga outreach for 500+ school students.",
  },
  {
    role: "Executive Committee, Saturnalia",
    period: "Nov 2025",
    body: "Headed core logistics (30–40 members) and deployed 75–100 volunteers across concurrent tracks.",
  },
];

export const principles = [
  {
    title: "Compute, then narrate",
    body: "Several projects use an LLM, never to produce a figure. Credit scores, path costs and strategy ratings are computed and stored with their parameters; the model only writes prose about them, and every project still works with no API key.",
  },
  {
    title: "Publish the negative result",
    body: "StrategySphere's backtest came back inverted. That is in the README.",
  },
  {
    title: "Write the bugs down",
    body: "AstraSynth logs 35. AquaSPH pins five physics bugs with regression tests.",
  },
  {
    title: "Measure on real infrastructure",
    body: "Live ECS rollbacks, a real Kubernetes cluster, kill -9 recovery tests.",
  },
];
