import type { Project } from "@/lib/types";

const CONFIDENTIAL_NOTE = "Full details are in the repository and confidential.";

export const projects: Project[] = [
  {
    id: "chainsaw-sound-detection",
    title:
      "Edge AI-Based Prototype for Chainsaw Sound Detection with Interactive Web Dashboard",
    description:
      "An edge AI system that detects chainsaw sounds on a Raspberry Pi to support forest monitoring, paired with a real-time georeferenced web dashboard.",
    imageSrc: "/media/project-chainsaw.svg",
    imageAlt:
      "Illustration of a sound waveform, forest treeline, and edge sensor representing chainsaw sound detection",
    tags: ["Edge AI", "TensorFlow Lite", "Real-Time Dashboard"],
    featured: true,
    role: "Capstone Project Lead",
    highlights: [
      "Reached 94.79% Float16 TFLite test accuracy with a 2.04 MB model (82.5% smaller than Float32).",
      "Ran edge inference at 34.68 ms mean latency on a Raspberry Pi 4.",
      "Detected chainsaw sounds at ≥90% accuracy through 50 m with ≈2.17 s mean alert latency.",
      "Passed 31/31 dashboard functional tests with real-time georeferenced events.",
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
        src: "/media/project-chainsaw-architecture.svg",
        alt: "Architecture diagram showing five layers from acoustic input and Raspberry Pi edge processing to HTTP events, backend storage, and a live dashboard",
        caption:
          "System architecture: audio flows from microphone input through edge inference to backend storage and a live dashboard.",
        category: "architecture",
      },
      {
        id: "chainsaw-frontend",
        src: "/media/project-chainsaw-frontend.jpg",
        alt: "Screenshot of the live monitoring dashboard showing a georeferenced detection map and a detection cluster detail panel",
        caption:
          "Frontend dashboard: live georeferenced detections and clustered event details.",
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
    title: "SJT HRMS — Situational Judgment Test Platform",
    description:
      "A local desktop platform for authoring and running Situational Judgment Tests, giving operators secure local accounts, guided assessment authoring, session control, and a dedicated candidate display.",
    imageSrc: "/media/project-sjt.svg",
    imageAlt:
      "Illustration of a desktop assessment workspace with a video stage and session timeline for the SJT HRMS platform",
    tags: ["Tauri", "Vue", "SQLite"],
    role: "Developer",
    highlights: [
      "Supports secure first-launch account setup with Argon2id authentication and local SQLite persistence.",
      "Lets operators author and preview assessments with video, timed, question, response, and instruction stages.",
      "Provides session control, candidate display, media playback, session history, and settings in a desktop app.",
    ],
    confidentialNote: CONFIDENTIAL_NOTE,
    architecture: {
      idea: [
        "Local desktop platform for authoring and running Situational Judgment Tests.",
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
  },
];
