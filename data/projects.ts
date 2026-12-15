import type { Project } from "@/lib/types";

const CONFIDENTIAL_NOTE = "Full details are in the repository and confidential.";

export const projects: Project[] = [
  {
    id: "chainsaw-sound-detection",
    title:
      "Edge AI-Based Prototype for Chainsaw Sound Detection with Interactive Web Dashboard",
    description:
      "An edge AI system that detects chainsaw sounds on a Raspberry Pi to support forest monitoring, paired with a real-time georeferenced web dashboard.",
    imageSrc: "/media/project-chainsaw-live-map.jpg",
    imageAlt:
      "Live map dashboard showing a georeferenced chainsaw detection marker, map legend, and operations console navigation",
    tags: ["Edge AI", "TensorFlow Lite", "Real-Time Dashboard"],
    featured: true,
    role: "Capstone Project Lead",
    highlights: [
      "Reached 94.79% Float16 TFLite test accuracy with a 2.04 MB model (82.5% smaller than Float32).",
      "Ran edge inference at 34.68 ms mean latency on a Raspberry Pi 4.",
      "Detected chainsaw sounds at ≥90% accuracy through 50 m with ≈2.17 s mean alert latency.",
      "Passed 31/31 dashboard functional tests with real-time georeferenced events.",
    ],
    features: [
      "On-device chainsaw sound classification on a Raspberry Pi",
      "Temporal confidence accumulation to suppress transient false alerts",
      "GPS-tagged detections with SQLite offline buffering and retransmission",
      "JWT-protected event API with PostgreSQL persistence and SSE streaming",
      "Real-time georeferenced dashboard with map, event list, and role-based views",
    ],
    architecture: {
      idea: [
        "Edge AI system that detects chainsaw sounds on a Raspberry Pi to support forest monitoring.",
        "Classifies audio on-device and forwards only compact, georeferenced alert events to a live dashboard.",
      ],
      architecture: [
        "An I2S MEMS microphone captures environmental audio for on-device processing.",
        "Raspberry Pi 4 converts short audio windows into Mel spectrograms and runs MobileNetV3-Small (Float16 TFLite) with temporal confidence accumulation.",
        "Confirmed events pair GPS coordinates, buffer in SQLite when offline, and POST as JSON over HTTP.",
        "FastAPI stores events in PostgreSQL, streams them over SSE, and feeds the React TypeScript dashboard.",
      ],
      frontend: [
        "React TypeScript dashboard shows a live georeferenced map and detection event list.",
        "Supports administrator and personnel views with real-time SSE updates and cluster details.",
      ],
      backend: [
        "FastAPI backend handles JWT-protected event ingestion and processing.",
        "PostgreSQL stores detections and device state, while SSE pushes updates to connected browsers.",
        "Offline-buffered events are retransmitted after the device reconnects.",
      ],
    },
    gallery: [
      {
        id: "chainsaw-idea",
        src: "/media/project-chainsaw-idea.svg",
        alt: "Concept diagram showing forest audio captured by a microphone, analyzed on an edge device, and sent as alerts to a web dashboard",
        caption:
          "Implementation idea: on-device acoustic detection sends compact alerts from the forest edge to a live dashboard.",
        category: "idea",
      },
      {
        id: "chainsaw-architecture",
        src: "/media/project-chainsaw-architecture-diagram.png",
        alt: "Five-layer architecture diagram showing acoustic input, Raspberry Pi edge processing, FastAPI backend and PostgreSQL data layer, and React TypeScript dashboard presentation",
        caption:
          "System architecture: five functional layers from acoustic input and edge processing to backend data and dashboard presentation.",
        category: "architecture",
      },
      {
        id: "chainsaw-frontend",
        src: "/media/project-chainsaw-live-map.jpg",
        alt: "Live map dashboard showing a georeferenced chainsaw detection marker, legend, and operations console navigation",
        caption:
          "Frontend live map: georeferenced detection markers with map legend and live status.",
        category: "frontend",
      },
      {
        id: "chainsaw-detections",
        src: "/media/project-chainsaw-detections.png",
        alt: "Active detections page showing an urgent chainsaw detection queue with confidence, location, coordinates, and action buttons",
        caption:
          "Frontend detections queue: prioritized active detections with confidence, location, and response actions.",
        category: "frontend",
      },
      {
        id: "chainsaw-backend",
        src: "/media/project-chainsaw-backend.svg",
        alt: "Backend data pipeline diagram showing JSON events entering FastAPI, storage in PostgreSQL, Server-Sent Events streaming, and offline buffer retransmission",
        caption:
          "Backend and data pipeline: event ingestion, storage, live streaming, and retransmission after reconnect.",
        category: "backend",
      },
    ],
  },
  {
    id: "focuslens-study-tracker",
    title: "FocusLens — Study Focus & Distraction Tracker",
    description:
      "A mobile-first study focus tracker that uses the phone camera to classify focused, distracted, away, and paused states in real time, alerting students when they drift and summarizing their focus behavior over time.",
    imageSrc: "/media/project-focuslens-dashboard.png",
    imageAlt:
      "FocusLens dashboard screenshot showing focus score, behavioral totals, and session history",
    tags: ["FastAPI", "YOLOv8n", "SQLite"],
    role: "Developer",
    highlights: [
      "Classifies camera frames as focused, distracted, away, or paused with grace windows that suppress single-frame false alarms.",
      "Runs YOLOv8n detection with NCNN on a Raspberry Pi while keeping raw camera frames in memory only.",
      "Tracks focus, distraction, away, and break totals in SQLite with a focus-score dashboard and session history.",
      "Provides browser audio/visual alerts, pause-break mode, and detection calibration controls.",
    ],
    features: [
      "Real-time study state tracking: focused, distracted, away, and paused",
      "Grace windows that suppress single-frame false alarms",
      "Browser audio/visual alerts with a one-tap pause-break mode",
      "Behavioral dashboard with focus score, totals, session history, and event log",
      "Detection calibration with stateless test detection and live diagnostics",
      "Sequential frame backpressure with in-memory-only frame processing",
    ],
    confidentialNote: CONFIDENTIAL_NOTE,
    architecture: {
      idea: [
        "Mobile-first study focus tracker that classifies focused, distracted, away, and paused states from the phone camera.",
        "Alerts students when they drift past short grace windows and summarizes focus behavior over time.",
      ],
      architecture: [
        "Phone browser captures frames and posts them sequentially to a single-worker FastAPI service on a Raspberry Pi.",
        "Frames are processed in memory by an NCNN YOLOv8n detector and a four-state grace-window state machine.",
        "SQLite stores sessions, state events, and settings while a dashboard polls live totals and history.",
      ],
      frontend: [
        "Responsive mobile-first UI provides Session, Dashboard, and Detection views with light and dark styling.",
        "Camera preview, browser audio/visual alerts, pause-break controls, live diagnostics, and a focus-score dashboard.",
      ],
      backend: [
        "FastAPI exposes session, frame, detection-settings, readiness, and history APIs.",
        "NCNN YOLOv8n detection maps person and distraction objects to states; SQLite persists sessions, events, and settings.",
        "Single-worker frame backpressure and readiness checks keep processing reliable on a Raspberry Pi.",
      ],
    },
    gallery: [
      {
        id: "focuslens-dashboard",
        src: "/media/project-focuslens-dashboard.png",
        alt: "FocusLens dashboard screenshot showing behavioral summary, focus score, focus, distraction and break totals, and session history",
        caption:
          "Dashboard view: focus score, behavioral totals, and session history.",
        category: "frontend",
      },
      {
        id: "focuslens-live-session",
        src: "/media/project-focuslens-live-session.png",
        alt: "FocusLens live session screen showing session status, start, pause, resume and end controls with live focus, distraction, away, break and focus score tiles",
        caption:
          "Live session view: camera monitoring controls with live state totals.",
        category: "frontend",
      },
    ],
  },
  {
    id: "aecc-election",
    title: "AECC Election — Real-Time Voting Display System",
    description:
      "A real-time election voting display system for Aneco Employees' Credit Cooperative that presents category-based vote tallies and lets administrators manage candidates and results.",
    imageSrc: "/media/project-aecc.svg",
    imageAlt:
      "Illustration of a ballot card and live vote tally bars for the AECC Election display system",
    tags: ["Next.js", "MySQL", "Real-Time SSE"],
    role: "Developer",
    highlights: [
      "Displays live category-based election results with vote counts and percentages.",
      "Streams updates to the public display in real time using Server-Sent Events.",
      "Provides a protected admin panel for managing candidates, votes, and categories.",
    ],
    features: [
      "Live category-based vote tallies with counts and percentages",
      "Election summary across nomination categories",
      "Real-time public display updates via Server-Sent Events",
      "Protected admin panel for candidates, votes, search, and categories",
      "Database-backed persistence for candidates, categories, and votes",
    ],
    confidentialNote: CONFIDENTIAL_NOTE,
    architecture: {
      idea: [
        "Real-time election voting display for Aneco Employees' Credit Cooperative with category-based results.",
        "Gives members a clear live view while administrators manage candidates and vote totals.",
      ],
      architecture: [
        "Public dashboard and admin panel connect to server API routes and a live event stream.",
        "Persistent database stores candidates, nomination categories, and vote counts.",
      ],
      frontend: [
        "Responsive results view shows live tallies and percentages by nomination category with an election summary.",
        "Admin interface supports candidate management, search, and vote adjustments per category.",
      ],
      backend: [
        "API routes handle candidate and vote operations backed by database persistence.",
        "Server-Sent Events stream live results to connected displays.",
      ],
    },
  },
  {
    id: "sjt-hrms",
    title: "CAS HRMS (Competency Assessment Simulation)— Situational Judgment Test Platform",
    description:
      "A local desktop platform for authoring and running Situational Judgment Tests for the virtual assessment environment, giving operators secure local accounts, guided assessment authoring, session control, and a dedicated candidate display.",
    imageSrc: "/media/project-sjt-assessment-editor.png",
    imageAlt:
      "CAS HRMS assessment editor screenshot showing assessment details, media import, and ordered video, instruction, and timed stages",
    tags: ["Tauri", "Vue", "SQLite"],
    role: "Developer",
    highlights: [
      "Supports secure first-launch account setup with Argon2id authentication and local SQLite persistence.",
      "Lets operators author and preview assessments with video, timed, question, response, and instruction stages.",
      "Provides session control, candidate display, media playback, session history, and settings in a desktop app.",
    ],
    features: [
      "First-launch local account setup with secure authentication",
      "Assessment editor with ordered video, timed, question, response, and instruction stages",
      "Media import for folders and supported files",
      "Assessment preview plus duplicate and delete controls",
      "Session control and a dedicated candidate display",
      "Session history, settings, and local SQLite persistence",
    ],
    confidentialNote: CONFIDENTIAL_NOTE,
    architecture: {
      idea: [
        "Local desktop platform for authoring and running Situational Judgment Tests for Competency Assessment Simulation.",
        "Keeps assessments, sessions, and candidate display under local operator control.",
      ],
      architecture: [
        "Tauri desktop shell hosts a Vue/Vuetify interface backed by local command services.",
        "Local SQLite storage persists accounts, assessments, sessions, media references, and settings.",
      ],
      frontend: [
        "Screens cover first-launch setup and login, assessments list/editor/preview, session control, candidate display, history, and settings.",
        "Vue/Vuetify UI provides guided stage editing and preview playback.",
      ],
      backend: [
        "Local Tauri command layer handles authentication, assessments and stages, sessions/media, and settings.",
        "Argon2id account security and SQLite persistence run entirely on the local machine.",
      ],
    },
    gallery: [
      {
        id: "cas-assessment-editor",
        src: "/media/project-sjt-assessment-editor.png",
        alt: "CAS HRMS assessment editor screenshot showing assessment details, media import, and ordered video, instruction, and timed stages",
        caption:
          "Assessment editor: build ordered assessment stages and import media for candidate sessions.",
        category: "frontend",
      },
    ],
  },
];
