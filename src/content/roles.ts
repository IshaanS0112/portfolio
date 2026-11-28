export type RoleId = "backend" | "ai" | "ml" | "pm" | "cloud";

export type Role = {
  id: RoleId;
  label: string; // short chip label
  color: string; // accent while this lens is on (also used by canvas + SVG, so a literal)
  phrase: string; // hero typing line: "I build <phrase>"
  title: string; // full role name
  pitch: string; // one-line claim shown when the lens is on
  skills: string[]; // only tools used in the projects listed for this role
  order: string[]; // project slugs, strongest evidence first
};

export const roles: Role[] = [
  {
    id: "backend",
    color: "#C6F432", // lint-ok
    phrase: "backend systems",
    label: "Backend",
    title: "Backend engineer",
    pitch: "APIs, job queues and data models that stay correct under load, crashes and retries.",
    skills: ["Go", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Supabase", "Docker", "SSE", "Webhooks"],
    order: ["aquasph", "strategysphere", "tradearenax", "vigil", "opsforge-nexus", "finsight-360", "astrasynth", "alpharisk-iq"],
  },
  {
    id: "ai",
    color: "#B794F6", // lint-ok
    phrase: "AI features",
    label: "AI",
    title: "AI engineer",
    pitch: "LLM features that can't invent a number: grounded context, figure checks, deterministic fallbacks.",
    skills: ["Claude API", "OpenAI-compatible APIs", "Multi-agent pipelines", "Structured output", "Grounding tests", "YOLO", "OpenCV"],
    order: ["finsight-360", "strategysphere", "vigil", "astrasynth", "alpharisk-iq"],
  },
  {
    id: "ml",
    color: "#3CC8B4", // lint-ok
    phrase: "ML pipelines",
    label: "ML",
    title: "ML engineer",
    pitch: "Models measured on real data, with baselines, error bars and the failure cases written down.",
    skills: ["YOLO", "ByteTrack", "OpenCV", "scikit-learn", "CUDA", "NumPy", "pandas", "BigQuery", "statsmodels"],
    order: ["vigil", "taco", "opsforge-nexus", "astrasynth", "funnelscope", "hpc-vision", "tradearenax"],
  },
  {
    id: "pm",
    color: "#FBBF24", // lint-ok
    phrase: "products people use",
    label: "Product",
    title: "Product / project manager",
    pitch: "Start from the user problem, size it, decide with data, then ship it with a team.",
    skills: ["Funnel analysis", "RICE", "A/B test design", "SQL / BigQuery", "Decision records", "Roadmaps", "Team leadership"],
    order: ["funnelscope", "vigil", "taco", "strategysphere", "autodeployx", "opsforge-nexus"],
  },
  {
    id: "cloud",
    color: "#60A5FA", // lint-ok
    phrase: "cloud infrastructure",
    label: "Cloud & DevOps",
    title: "Cloud & DevOps engineer",
    pitch: "Deploys that roll themselves back, SLOs with burn-rate alarms, and infrastructure as code with every cost priced.",
    skills: ["AWS ECS Fargate", "Terraform", "GitHub Actions", "OIDC", "Docker", "Kubernetes", "Prometheus", "Trivy", "cosign"],
    order: ["autodeployx", "opsforge-nexus", "aquasph", "vigil"],
  },
];

export const getRole = (id: string | null | undefined) => roles.find((r) => r.id === id);
