import Link from "next/link";
import DifficultyBadge from "./DifficultyBadge";
import { type Paper, getTopicById } from "@/lib/data";

export default function PaperCard({ paper }: { paper: Paper }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">June {paper.year}</h3>
          <div className="text-xs text-slate-400 mt-0.5">Paper 1 · 8CH0/01 · {paper.totalMarks} marks</div>
        </div>
        <DifficultyBadge difficulty={paper.difficulty} />
      </div>

      <p className="text-sm text-slate-500 leading-relaxed">{paper.notes}</p>

      {paper.topicsHeavy.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {paper.topicsHeavy.map((tid) => {
            const topic = getTopicById(tid);
            if (!topic) return null;
            return (
              <Link
                key={tid}
                href={`/topics/${tid}`}
                className={`text-xs px-1.5 py-0.5 rounded border ${topic.bgClass} ${topic.borderClass} ${topic.colorClass} hover:opacity-75 transition-opacity`}
              >
                T{tid}
              </Link>
            );
          })}
        </div>
      )}

      <div className="flex gap-2 pt-1 mt-auto">
        <a
          href={paper.qpFile}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-1.5 px-2 rounded border border-slate-200 bg-slate-50 text-slate-700 text-sm hover:bg-slate-100 transition-colors"
        >
          Question Paper
        </a>
        <a
          href={paper.msFile}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-1.5 px-2 rounded border border-slate-200 bg-slate-50 text-slate-700 text-sm hover:bg-slate-100 transition-colors"
        >
          Mark Scheme
        </a>
      </div>
    </div>
  );
}
