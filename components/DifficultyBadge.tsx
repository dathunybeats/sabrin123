import { difficultyConfig, type Difficulty } from "@/lib/data";

export default function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const cfg = difficultyConfig[difficulty];
  const stars = "★".repeat(cfg.stars) + "☆".repeat(4 - cfg.stars);

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium border ${cfg.color} ${cfg.bg} ${cfg.border}`}
    >
      <span>{stars}</span>
      <span>{cfg.label}</span>
    </span>
  );
}
