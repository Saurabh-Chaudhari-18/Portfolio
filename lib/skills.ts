import {
  siDjango,
  siDocker,
  siFastapi,
  siHibernate,
  siMysql,
  siNextdotjs,
  siOpenjdk,
  siOpentelemetry,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siSpringsecurity,
  siTypescript,
} from "simple-icons";

export type SkillIcon = {
  title: string;
  slug: string;
  path: string;
  hex: string;
};

// Simple Icons ships the OpenJDK mark under that name; recruiters read "Java".
const java: SkillIcon = { ...siOpenjdk, title: "Java" };
// MySQL's brand blue is too dark for thin strokes on a graphite key.
const mysql: SkillIcon = { ...siMysql, hex: "8CC8EA" };

// 3×5 grid — consumed by the 3D keyboard (one icon per keycap) and, on mobile,
// by the flat list below for the static skills grid that replaces the
// hover-driven keyboard interaction. Taglines live in the i18n dictionary
// under `keyboard.taglines.<slug>`. Rows go backend → data/Python → client/ops.
export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [java, siSpringboot, siSpringsecurity, siHibernate, mysql],
  [siPostgresql, siRedis, siPython, siFastapi, siDjango],
  [siReact, siTypescript, siNextdotjs, siDocker, siOpentelemetry],
] as const;

export const SKILLS_FLAT: readonly SkillIcon[] = SKILLS_GRID.flat();
