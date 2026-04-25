import Link from "next/link";
import { type Topic } from "@/lib/data";

const difficultyLabel = {
  accessible: { label: "Accessible", color: "text-emerald-600" },
  moderate: { label: "Moderate", color: "text-amber-600" },
  challenging: { label: "Challenging", color: "text-orange-600" },
};

export default function TopicCard({ topic }: { topic: Topic }) {
  const diff = difficultyLabel[topic.topicDifficulty];

  return (
    <Link href={`/topics/${topic.id}`}>
      <div className={`bg-white border rounded-lg p-4 h-full flex flex-col gap-2.5 hover:border-slate-300 transition-colors ${topic.borderClass}`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-mono font-semibold px-1.5 py-0.5 rounded border ${topic.bgClass} ${topic.borderClass} ${topic.colorClass}`}>
            T{topic.id}
          </span>
          <span className={`text-xs ${diff.color}`}>{diff.label}</span>
        </div>

        <h3 className="text-sm font-semibold text-slate-800 leading-snug">{topic.name}</h3>

        <ul className="space-y-1">
          {topic.keyConcepts.slice(0, 3).map((concept, i) => (
            <li key={i} className="flex items-start gap-1.5 text-xs text-slate-500">
              <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${topic.dotClass}`} />
              {concept}
            </li>
          ))}
          {topic.keyConcepts.length > 3 && (
            <li className={`text-xs ${topic.colorClass}`}>
              +{topic.keyConcepts.length - 3} more →
            </li>
          )}
        </ul>
      </div>
    </Link>
  );
}
