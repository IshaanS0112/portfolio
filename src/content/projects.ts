// Every number here comes from the project's own repo or its measured runs
// (defence sheets refreshed 7–11 Nov 2026). Do not add figures that were not measured.

import type { RoleId } from "./roles";

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  name: string;
  domain: string; // neutral one-liner shown on cards
  roles: Partial<Record<RoleId, string>>; // role-specific framing of the same facts
  claim: string; // headline: the finding or outcome, with a number
  summary: string;
  stack: string[];
  metrics: Metric[];
  highlights: { title: string; body: string }[];
  honesty: string; // what is real vs simulated, or what broke
  repo?: string; // absent for projects that are not on GitHub
  live?: string;
  images: { src: string; alt: string }[];
  featured: boolean;
};

const gh = (r: string) => `https://github.com/IshaanS0112/${r}`;

export const projects: Project[] = [
  {
    slug: "vigil",
    name: "VIGIL",
    domain: "Computer vision · IoT",
    roles: {
      ml: "YOLO + ByteTrack speed estimation from drone video: median error 3.3 → 0.6 km/h, detection recall 76% → 84%.",
      ai: "Vision pipeline that turns drone video into speeding alerts for the 3 nearest on-duty guards in 0.23 s.",
      backend: "Three subsystems on one Supabase Postgres with row-level security; a database trigger dispatches alerts in 0.23 s median.",
      pm: "Software lead on a 4-person team across three user groups (drivers, guards, admins), with privacy designed in from day one.",
      cloud: "Edge-to-cloud pipeline with offline queues and sync: 0 scans lost in a 2-minute network outage.",
    },
    claim: "Campus vehicle monitoring from drone video, RFID gates and parking cameras. Speeding alerts reach the nearest guard in 0.23 s.",
    summary:
      "Year-long capstone at TIET with three subsystems on one Supabase Postgres database, a web console and two Flutter apps. Gate: ESP32 RFID over LoRa with AES-256-GCM. Road: drone video through YOLO and ByteTrack to estimate speed. Lot: homography-registered overhead video for live bay occupancy. I built all the software.",
    stack: ["Python", "YOLO", "ByteTrack", "OpenCV", "Supabase", "Flutter", "ESP32", "LoRa"],
    metrics: [
      { value: "0.6 km/h", label: "median speed error (was 3.3)" },
      { value: "0.23 s", label: "alert to nearest guard" },
      { value: "84%", label: "detection recall (was 76%)" },
      { value: "34.1 fps", label: "yolo11s at 1280 px, M4 Pro" },
    ],
    highlights: [
      {
        title: "Speed from drone video",
        body: "Frame stabilisation, scale self-calibration from car widths and a 2-sigma reliability gate. Camera timestamps cut p90 frame-timing error from 3.94 to 0.02 km/h; parked cars falsely read at ≥5 km/h dropped from 54% to 5%.",
      },
      {
        title: "Gate that never loses a scan",
        body: "ESP32 + RFID over 433 MHz LoRa, AES-256-GCM end to end (0.07 ms on the ESP32), commit-confirmed ACKs and idempotent retries. 0.6 s median tap-to-commit; 0 scans lost in a 2-minute outage.",
      },
      {
        title: "Privacy by design",
        body: "No number plates are read, gate logs and camera data are never joined, keys are least-privilege, and only campus emails can sign in as guards.",
      },
    ],
    honesty: "A team project (4 people) on a real campus. Numbers are from real runs in the repo's README; the parking lot demo uses 165 bays.",
    repo: "https://github.com/anmolol117/VIGIL_Capstone",
    images: [
      { src: "/work/vigil/speed-console.jpg", alt: "VIGIL speed console: tracked vehicles from drone video with live speeds" },
      { src: "/work/vigil/parking-console.jpg", alt: "VIGIL parking console with bay occupancy" },
      { src: "/work/vigil/guard-alert-app.png", alt: "Guard Alert Flutter app" },
      { src: "/work/vigil/architecture.png", alt: "VIGIL system architecture" },
    ],
    featured: true,
  },
  {
    slug: "aquasph",
    name: "AquaSPH",
    domain: "Simulation platform",
    roles: {
      backend: "Go job platform with leases and fencing tokens: 2,852 req/s reads at p99 20 ms, and jobs survive kill -9.",
      cloud: "Multi-tenant service that recovered from two kill -9s and serves repeat jobs from a content-addressed cache in 15 ms.",
    },
    claim: "Fluid solver with bit-identical output at any thread count. Repeat runs come back in 15 ms instead of 11 s.",
    summary:
      "A deterministic 3D smoothed-particle-hydrodynamics solver in C++17/OpenMP, wrapped as a multi-tenant simulation service in Go. You submit a simulation over HTTP, watch it run live, and get machine-readable physics back. Because output is bit-identical across thread counts, a content-addressed result cache is sound.",
    stack: ["C++17", "OpenMP", "Go", "PostgreSQL", "Next.js", "WebGL", "Blender"],
    metrics: [
      { value: "3.49×", label: "speedup on 4 cores" },
      { value: "15 ms", label: "cache hit vs 11 s run" },
      { value: "2,852", label: "req/s reads at p99 20 ms" },
      { value: "229", label: "tests (C++, Go, web)" },
    ],
    highlights: [
      {
        title: "Job queue that survives kill -9",
        body: "Postgres SKIP LOCKED queue with leases and fencing tokens. A job survived two kill -9s and finished on attempt 3. A mutation test proves the tenant row lock matters: without it, 8 of 8 claims beat a limit of 2.",
      },
      {
        title: "Five physics bugs, each pinned by a test",
        body: "Five errors in the force law and reference formulas, each of which still produced something that looked like water. An adaptive CFL timestep replaced v1's velocity clamp, which had dragged density from 953 to 447 kg/m³.",
      },
      {
        title: "Platform plumbing",
        body: "Per-tenant limits, idempotency keys, signed webhooks through a transactional outbox, SSE progress, and a Next.js console with WebGL playback.",
      },
    ],
    honesty:
      "Every scenario carries a credibility tier. The dam break runs about 52% behind the Ritter solution, and the README says why rather than hiding it.",
    repo: gh("AquaSPH"),
    images: [
      { src: "/work/aquasph/console.png", alt: "AquaSPH console overview with job metrics and cache-hit chart" },
      { src: "/work/aquasph/playback.png", alt: "AquaSPH WebGL simulation playback" },
      { src: "/work/aquasph/render.jpg", alt: "Blender Cycles render of a coastal wave simulation" },
    ],
    featured: true,
  },
  {
    slug: "tradearenax",
    name: "TradeArenaX",
    domain: "Trading simulation",
    roles: {
      backend: "Event-driven matching engine with per-agent latency: ~4,000 steps/s, 555 tests, PnL conserved to 1e-13 on every run.",
      ml: "Separates real signal from luck across Monte Carlo parameter sweeps with Deflated Sharpe and overfitting probability.",
    },
    claim: "Event-driven order-book engine with per-agent latency. Every run checks that money is conserved, to 1e-13.",
    summary:
      "An event-driven market microstructure simulator: a price-time-priority limit order book, five trading desks under per-agent latency, and analytics that separate real edge from multiple-testing luck. Synthetic prices; not investment advice.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "NumPy"],
    metrics: [
      { value: "555", label: "tests passing" },
      { value: "~1e-13", label: "PnL conservation residual" },
      { value: "~4,000", label: "steps/s with 5 desks" },
      { value: "154", label: "latency races recorded" },
    ],
    highlights: [
      {
        title: "Spread decomposition per trade",
        body: "Effective spread split into realised spread and price impact over 1, 5 and 20 steps, so each desk's PnL has a cause, not just a number.",
      },
      {
        title: "Overfitting checks",
        body: "Deflated Sharpe Ratio and Probability of Backtest Overfitting over Monte Carlo parameter sweeps.",
      },
      {
        title: "Bugs found by the invariant",
        body: "A conservation check runs on every simulation. It caught a float-residue 'phantom price level' and a hash() seeding bug that broke cross-process reproducibility.",
      },
    ],
    honesty: "Prices are synthetic and labelled as such. The point is the mechanics and the analytics, not a trading claim.",
    repo: gh("TradeArenaX"),
    images: [
      { src: "/work/tradearenax/workspace.png", alt: "TradeArenaX workspace: liquidity surface, book ladder and stop table" },
      { src: "/work/tradearenax/risk.png", alt: "TradeArenaX risk panel" },
      { src: "/work/tradearenax/performance.png", alt: "TradeArenaX performance panel" },
    ],
    featured: false,
  },
  {
    slug: "opsforge-nexus",
    name: "OpsForge Nexus",
    domain: "SRE platform",
    roles: {
      cloud: "Canary rollouts on Kubernetes gated by SLO burn rates, with automatic rollback. Injected faults caught in 5.5–13.7 s.",
      ml: "Unsupervised anomaly detection (z-score, STL, Isolation Forest) with 2-of-3 consensus to cut false alarms.",
      backend: "A 5-second control loop on FastAPI + Postgres that decides whether to promote or roll back each release.",
      pm: "Turns reliability into decisions: DORA delivery metrics, SLO compliance and the business cost of each incident.",
    },
    claim: "Canary rollouts on a real Kubernetes cluster, gated by SLO burn rates. Injected faults caught in 5.5–13.7 s.",
    summary:
      "Reliability analytics for six microservices on a kind cluster. A 5-second control loop decides whether a release is safe to promote, whether a service is burning its error budget, whether an incident is a root cause or a cascade, and what it cost. It tests itself with chaos drills.",
    stack: ["Python", "FastAPI", "Kubernetes", "PostgreSQL", "React 19", "scikit-learn"],
    metrics: [
      { value: "5.5–13.7 s", label: "chaos-drill detection" },
      { value: "6", label: "services on a real cluster" },
      { value: "153", label: "tests" },
      { value: "14.4×", label: "fastest burn-rate alarm" },
    ],
    highlights: [
      {
        title: "Staged canary with automatic rollback",
        body: "5 → 25 → 50 → 100% traffic, 45 s and 20 requests per stage, SPRT-gated, with anti-flapping cooldown.",
      },
      {
        title: "Anomaly consensus",
        body: "z-score, STL and Isolation Forest must agree 2 of 3, three times in a row, before anything is flagged.",
      },
      {
        title: "Root cause vs cascade",
        body: "Incidents are classified over the service dependency graph, priced for business impact, and rolled into DORA and SLO reports.",
      },
    ],
    honesty: "The cluster is local (kind), not a production fleet. Every detection time comes from injected drills on it.",
    repo: gh("OpsForge-Nexus"),
    images: [
      { src: "/work/opsforge/console.jpg", alt: "OpsForge service dependency graph with open incidents" },
      { src: "/work/opsforge/insights.jpg", alt: "OpsForge insights view" },
    ],
    featured: true,
  },
  {
    slug: "astrasynth",
    name: "AstraSynth",
    domain: "Robotics planning",
    roles: {
      ml: "OpenCV terrain perception with propagated uncertainty, stress-tested with seeded Monte Carlo P10/P50/P90 studies.",
      ai: "AI planning (A*, D* Lite, CBS, behaviour tree) where the LLM only narrates the computed risk report.",
      backend: "Postgres job queue, Prometheus metrics and 416 tests behind planners whose repairs cut node expansions 97–99%.",
    },
    claim: "Rover route repairs with 97–99% fewer node expansions than replanning from scratch.",
    summary:
      "Planetary rover mission planning: terrain perception with propagated uncertainty, a Nav2-style layered costmap, and A*, Theta*, D* Lite and CBS planners on one shared cost model, with a behaviour-tree executive and a three.js mission control.",
    stack: ["Python", "FastAPI", "OpenCV", "React", "three.js", "PostgreSQL", "Blender"],
    metrics: [
      { value: "97–99%", label: "fewer expansions (D* Lite)" },
      { value: "298 → 62 ms", label: "warm A* on 192², bit-identical" },
      { value: "416", label: "tests incl. property tests" },
      { value: "35", label: "bugs documented" },
    ],
    highlights: [
      {
        title: "One cost model, four planners",
        body: "A* expands 18–37% fewer nodes than Dijkstra at identical optimal cost. D* Lite repairs were verified equal-cost to a fresh A* on randomised terrain.",
      },
      {
        title: "Robustness, not one lucky run",
        body: "Seeded Monte Carlo studies report P10/P50/P90. Multi-rover deconfliction avoids a ~5×10¹³ joint state space for 3 rovers on 192².",
      },
      {
        title: "Ops around it",
        body: "Postgres SKIP LOCKED job queue, Prometheus metrics, and Blender-scripted assets in the mission control.",
      },
    ],
    honesty: "Terrain is synthetic. The repo keeps a log of 35 bugs, including a thin-wall bug where a 0.54 cost reading hid a lethal 0.85 obstacle.",
    repo: gh("AstraSynth"),
    images: [
      { src: "/work/astrasynth/overview.png", alt: "AstraSynth mission control overview" },
      { src: "/work/astrasynth/fleet.png", alt: "AstraSynth rover fleet view" },
      { src: "/work/astrasynth/pipeline.png", alt: "AstraSynth terrain analysis pipeline" },
    ],
    featured: true,
  },
  {
    slug: "autodeployx",
    name: "AutoDeployX",
    domain: "CI/CD on AWS",
    roles: {
      cloud: "CI/CD to AWS ECS Fargate with OIDC, signed images and Terraform. A deliberately broken deploy rolled back with zero downtime.",
      pm: "23 decision records, each with the rejected alternative and its cost; every billable option priced and off by default (≈ $48/month).",
    },
    claim: "CI/CD to AWS ECS Fargate that rolled back a deliberately broken deploy with zero downtime.",
    summary:
      "A git push goes through build, vulnerability scan, image signing, a schema migration and rollout. If the new version fails its health check, the ECS circuit breaker restores the previous one before traffic moves. All Terraform, no stored cloud keys.",
    stack: ["Terraform", "AWS ECS Fargate", "GitHub Actions", "OIDC", "Trivy", "cosign"],
    metrics: [
      { value: "0 s", label: "downtime in live rollback drill" },
      { value: "9", label: "Terraform modules" },
      { value: "23", label: "ADRs with rejected alternatives" },
      { value: "≈ $48", label: "per month, default stack" },
    ],
    highlights: [
      {
        title: "Cost and safety enforced in CI",
        body: "A database connection-budget gate (peak 29 of 77 usable), 21 self-tested policy-as-code rules plus checkov, every billable option priced and off by default.",
      },
      {
        title: "Supply chain",
        body: "GitHub OIDC instead of stored keys, Trivy-gated and cosign-signed ARM64 images, migrations as a pre-rollout task.",
      },
      {
        title: "Measured SLOs",
        body: "99% SLO with burn-rate alarms at 14.4× over 1 h and 6× over 6 h; rate limit 20 r/s per IP.",
      },
    ],
    honesty: "Both services were deployed live several times and the drill was real. The stack is torn down between runs to keep costs near zero.",
    repo: gh("AutoDeployX"),
    images: [
      { src: "/work/autodeployx/architecture.svg", alt: "AutoDeployX architecture diagram" },
      { src: "/work/autodeployx/rollback.svg", alt: "AutoDeployX rollback sequence" },
      { src: "/work/autodeployx/dashboard.png", alt: "Deployed sample app dashboard" },
    ],
    featured: true,
  },
  {
    slug: "finsight-360",
    name: "FinSight 360",
    domain: "Financial analytics",
    roles: {
      ai: "Multi-agent research memo where every figure is checked against computed data. A test injects a fake number and asserts it is cut.",
      backend: "FastAPI service running six independent models with deterministic fallbacks: an LLM outage changes prose, never a number. 329 tests.",
    },
    claim: "Financial analysis with a multi-agent LLM memo that can't invent a figure, and models that flag disagreement instead of averaging it.",
    summary:
      "Runs independent models on a company's sourced statements and share prices: Altman and Ohlson for bankruptcy risk, Piotroski and Beneish for earnings quality, Merton for the market's view of default, a DCF with Monte Carlo, and a six-method portfolio lab.",
    stack: ["Python", "FastAPI", "NumPy", "SciPy", "React"],
    metrics: [
      { value: "329", label: "tests" },
      { value: "6", label: "independent risk & valuation models" },
      { value: "3", label: "real companies analysed" },
      { value: "1.30 / 3.16", label: "solved vs naive default distance" },
    ],
    highlights: [
      {
        title: "Disagreement is a finding",
        body: "When Altman says safe and Ohlson says risky, the verdict is MIXED_SIGNAL, not an average. On Vodafone Idea the memo explains the DD gap: the naive model used a trailing +90% return.",
      },
      {
        title: "Portfolio Lab",
        body: "Mean-variance, risk parity, HRP with dendrogram, component VaR and a credit-verdict overlay on one set of estimates.",
      },
      {
        title: "Checked research memo",
        body: "A multi-agent memo where every figure is checked against the computed context before it ships.",
      },
    ],
    honesty: "Portfolio results are in-sample and labelled so. Price data is 72 monthly observations per ticker (2019–2024).",
    repo: gh("FinSight-360"),
    images: [
      { src: "/work/finsight/overview.png", alt: "FinSight 360 Caterpillar credit overview" },
      { src: "/work/finsight/merton.png", alt: "Merton distance-to-default view" },
      { src: "/work/finsight/frontier.png", alt: "Portfolio Lab efficient frontier" },
    ],
    featured: true,
  },
  {
    slug: "alpharisk-iq",
    name: "AlphaRisk IQ",
    domain: "Risk analytics",
    roles: {
      backend: "Risk API on FastAPI + PostgreSQL with 156 tests, many asserting closed-form results rather than recorded values.",
      ai: "LLM narrative over a structured context, with a deterministic fallback that always produces the full report.",
    },
    claim: "Risk analytics API with out-of-sample backtesting. Found a textbook rule about tail risk only holds above ~97.5% confidence.",
    summary:
      "Portfolio risk engine: Sharpe and Sortino under both downside-deviation conventions, historical and parametric VaR with expected shortfall, Kupiec-tested out-of-sample VaR backtesting, and beta-adjusted stress tests against cited index drawdowns.",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "Docker"],
    metrics: [
      { value: "+69%", label: "historical over parametric VaR at 99%" },
      { value: "0.89×", label: "param/hist VaR at 95%" },
      { value: "156", label: "tests, many vs closed forms" },
      { value: "~17%", label: "Sortino convention gap" },
    ],
    highlights: [
      {
        title: "The VaR crossover",
        body: "With variance fixed, fatter extremes must be paid for with a more peaked body, so below ~97.5% the ordering reverses. Working out why that wasn't a bug was the most useful day of the project.",
      },
      {
        title: "Out-of-sample backtest",
        body: "Kupiec proportion-of-failures on rolling 250-day windows, with a clear note on what it does not test.",
      },
    ],
    honesty: "The demo portfolio uses a reproducible synthetic fixture. Stress scenarios use cited closing levels.",
    repo: gh("AlphaRisk-IQ"),
    images: [],
    featured: false,
  },
  {
    slug: "strategysphere",
    name: "StrategySphere",
    domain: "Decision analytics",
    roles: {
      ai: "LLM narration from a frozen context through any OpenAI-compatible endpoint; invented citations are dropped and counted.",
      backend: "46 API operations, RFC 9457 errors, an N+1 fix (13 → 3 queries) and 545 tests that need no DB or network.",
      pm: "SWOT, GE-McKinsey and Five Forces scored against 6,085 SEC filers, then a published backtest showing the verdict doesn't predict growth.",
    },
    claim: "Backtested its own strategy verdict on 2,979 company-years, then published the negative result.",
    summary:
      "Strategy analysis where every figure is recomputable: SWOT scored against sector medians from 6,085 SEC EDGAR filers, a GE-McKinsey matrix, Porter's Five Forces and 10,000-draw Monte Carlo. The LLM only narrates a frozen context.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "React"],
    metrics: [
      { value: "545", label: "tests, no DB or network" },
      { value: "6,085", label: "EDGAR filers benchmarked" },
      { value: "13 → 3", label: "queries after N+1 fix" },
      { value: "18.7×", label: "faster benchmark cache" },
    ],
    highlights: [
      {
        title: "Negative result, published",
        body: "CY2020 came back inverted (ρ = −0.084, p = 0.0025); CY2021 was chance (p = 0.31). Both are in the README.",
      },
      {
        title: "LLM kept on a leash",
        body: "Narration is constrained to a frozen context. Invented citations are dropped and counted.",
      },
    ],
    honesty: "The verdict does not predict growth. That is the finding, and the tool says so.",
    repo: gh("StrategySphere"),
    images: [
      { src: "/work/strategysphere/dashboard.jpg", alt: "StrategySphere dashboard" },
      { src: "/work/strategysphere/matrix.jpg", alt: "GE-McKinsey matrix" },
    ],
    featured: false,
  },
  {
    slug: "funnelscope",
    name: "FunnelScope",
    domain: "Product analytics",
    roles: {
      pm: "Found where 85% of lost shoppers leave, sized the fix (≤ $41k), ranked options with RICE and designed the A/B test.",
      ml: "Funnel on 4.3M events validated two ways, then Holm-corrected tests: the expected mobile gap was noise (p = 0.27).",
    },
    claim: "4.3M GA4 events: 85% of lost shoppers leave at one step, and the expected mobile gap was noise.",
    summary:
      "Product analytics on Google's public GA4 export in BigQuery: an ordered funnel cross-validated two ways, significance-tested segments, cohort retention, opportunity sizing, a designed A/B test and a RICE-ranked decision memo.",
    stack: ["BigQuery SQL", "Python", "pandas", "statsmodels"],
    metrics: [
      { value: "4.3M", label: "raw events analysed" },
      { value: "81.9%", label: "drop at view → cart" },
      { value: "1.8×", label: "returning vs new conversion" },
      { value: "≤ $41k", label: "sized opportunity" },
    ],
    highlights: [
      {
        title: "Two methods, one answer",
        body: "Two independent SQL funnels disagreed by 17%. The cause was repeat events and batched GA4 timestamps. After the fix they match exactly, and the pipeline refuses to publish otherwise.",
      },
      {
        title: "Decision, not a dashboard",
        body: "Holm-corrected z-tests, RICE ranking (top option 4.8× the next) and a 3-week, 6,072-per-arm A/B test design.",
      },
    ],
    honesty: "The $41k is an upper bound and labelled as one.",
    repo: gh("FunnelScope"),
    live: "https://ishaans0112.github.io/FunnelScope/",
    images: [
      { src: "/work/funnelscope/hero.png", alt: "FunnelScope report" },
      { src: "/work/funnelscope/segments.png", alt: "FunnelScope segment significance chart" },
    ],
    featured: false,
  },
  {
    slug: "hpc-vision",
    name: "HPC-Vision",
    domain: "GPU computing",
    roles: {
      ml: "CUDA kernels (naive and shared-memory tiled) against OpenMP and OpenCL, measuring where speedup stops and why.",
    },
    claim: "Matrix multiply across Serial, OpenMP, OpenCL and CUDA. Efficiency drops from 98% to 73% because memory bandwidth runs out.",
    summary:
      "The same dense matmul implemented four ways (CUDA naive and tiled), benchmarked on one problem. The point is what each parallel model buys and where the speedup stops.",
    stack: ["C", "CUDA", "OpenCL", "OpenMP", "Python"],
    metrics: [
      { value: "5.0–6.3×", label: "OpenMP speedup, 8 threads" },
      { value: "98% → 73%", label: "efficiency, 4T → 8T" },
      { value: "27.1 → 5.4 s", label: "N=2048 serial → OpenMP" },
    ],
    highlights: [
      {
        title: "The drop-off is the finding",
        body: "The naive triple loop is bandwidth bound, so past four threads the cores queue on the same memory bus instead of computing.",
      },
    ],
    honesty: "The README marks which timings were measured and which (OpenCL, CUDA-tiled) are approximate.",
    repo: gh("HPC-Vision"),
    images: [],
    featured: false,
  },
];

// TACO sits right after VIGIL so it is visible early in the "All" rail
projects.splice(1, 0, {
  slug: "taco",
  name: "TACO",
  domain: "Biomedical IoT",
  roles: {
    ml: "Sensor fusion on an ESP32: airflow, thermal, CO₂ and humidity combined into one risk index, with failed sensors dropping out cleanly.",
    pm: "Turned a clinical problem (blockage caught only once oxygen drops) into an early-warning spec, benchmarked against IIT Bombay's ATMEN monitor.",
  },
  claim: "Early warning for tracheostomy tube blockage: four sensors fused into one risk index on an ESP32, for an ICMR-funded project.",
  summary:
    "Tracheostomy tube blockage is usually caught late, when the patient's oxygen is already falling. TACO (Tracheostomy Airway Care Observer) watches three independent physical signals and fuses them into a Predictive Airway Risk Index (PARI) with green, yellow and red alert tiers, streamed to a Python dashboard.",
  stack: ["ESP32", "Arduino C++", "MPXV7002DP", "ADS1115", "I²C / UART", "Python"],
  metrics: [
    { value: "4", label: "sensing channels fused into PARI" },
    { value: "3", label: "alert tiers: green, yellow, red" },
    { value: "16-bit", label: "pressure ADC (ADS1115)" },
    { value: "2 s", label: "slow-sensor poll; down after 4 misses" },
  ],
  highlights: [
    {
      title: "Signals that fail independently",
      body: "Airflow pressure from an MPXV7002DP differential sensor, infrared tube-wall temperature, and humidity plus CO₂. A cough spikes pressure but doesn't flatten the thermal rhythm, and humidity below 70% flags crusting before any obstruction exists.",
    },
    {
      title: "Embedded details that bite",
      body: "The MPXV7002DP idles at 2.5 V and swings up on exhale and down on inhale, flattening when the tube blocks. It is read through a 16-bit ADS1115 instead of the ESP32's noisy 12-bit ADC. The 5 V CO₂ sensor talks to the 3.3 V ESP32 through a level shifter, and every sensor has an up/down flag so a dead one drops out of PARI.",
    },
    {
      title: "Weighted risk index",
      body: "PARI = 0.35 pressure + 0.25 thermal + 0.25 CO₂ + 0.15 humidity, clamped to 0–1, with a 30-sample baseline taken at boot. Streams 11 fields per line at 115200 baud to the dashboard.",
    },
  ],
  honesty:
    "A bench prototype on a tube rig: no patients and no clinical data. PARI weights and thresholds are reasoned design choices, not fitted, and the dashboard's demo mode is synthetic and labelled as such.",
  images: [{ src: "/work/taco/pari.svg", alt: "Diagram: four sensors weighted into the PARI risk index on an ESP32, mapped to green, yellow and red tiers" }],
  featured: true,
});

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
