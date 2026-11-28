import {
  siArduino, siClaude, siDocker, siEspressif, siFastapi, siFlutter, siGit, siGithubactions, siGo, siGooglebigquery,
  siGrafana, siKubernetes, siLangchain, siLinux, siMongodb, siNextdotjs, siNodedotjs, siNumpy, siOnnx, siOpencv,
  siOpenjdk, siPandas, siPostgresql, siPrometheus, siPython, siPytorch, siReact, siScikitlearn, siSupabase,
  siTailwindcss, siTerraform, siTrivy, siTypescript, siCplusplus, siUltralytics, siJupyter, siVercel, siR,
} from "simple-icons";
import type { RoleId } from "./roles";

export type Skill = { name: string; path?: string; hex: string; roles: RoleId[] };

type Icon = { title: string; path: string; hex: string };
const s = (icon: Icon, roles: RoleId[], name = icon.title): Skill => ({ name, path: icon.path, hex: icon.hex, roles });

// Tools used in the projects, plus a few Ishaan has confirmed using elsewhere (Java, R, MongoDB, LangChain, ONNX, Grafana).
export const skills: Skill[] = [
  s(siPython, ["backend", "ai", "ml"]),
  s(siGo, ["backend", "cloud"]),
  s(siCplusplus, ["backend", "ml"], "C++"),
  s(siTypescript, ["backend"]),
  s(siOpenjdk, ["backend"], "Java"),
  s(siR, ["ml", "pm"]),
  s(siFastapi, ["backend", "ai"]),
  s(siPostgresql, ["backend", "cloud"]),
  s(siMongodb, ["backend"]),
  s(siSupabase, ["backend", "cloud"]),
  s(siNodedotjs, ["backend"], "Node.js"),
  s(siPytorch, ["ml", "ai"]),
  s(siScikitlearn, ["ml"], "scikit-learn"),
  s(siOpencv, ["ml", "ai"]),
  s(siUltralytics, ["ml", "ai"], "YOLO"),
  s(siNumpy, ["ml"]),
  s(siPandas, ["ml", "pm"]),
  s(siOnnx, ["ml"]),
  s(siClaude, ["ai"], "Claude API"),
  s(siLangchain, ["ai"]),
  s(siJupyter, ["ml", "pm"]),
  s(siGooglebigquery, ["pm", "ml"], "BigQuery"),
  { name: "AWS", hex: "FF9900", roles: ["cloud"] },
  s(siDocker, ["cloud", "backend"]),
  s(siKubernetes, ["cloud"]),
  s(siTerraform, ["cloud"]),
  s(siGithubactions, ["cloud"], "GitHub Actions"),
  s(siPrometheus, ["cloud"]),
  s(siGrafana, ["cloud"]),
  s(siTrivy, ["cloud"]),
  s(siLinux, ["cloud", "backend"]),
  s(siGit, ["backend", "cloud"]),
  s(siVercel, ["cloud"]),
  s(siReact, ["backend", "pm"]),
  s(siNextdotjs, ["backend"], "Next.js"),
  s(siTailwindcss, ["backend"], "Tailwind CSS"),
  s(siFlutter, ["backend", "pm"]),
  s(siEspressif, ["ml"], "ESP32"),
  s(siArduino, ["ml"]),
];

/** Brand colours that vanish on a near-black page get lifted to light grey. */
export function visibleHex(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.28 ? "#E8EAED" : `#${hex}`; // lint-ok
}
