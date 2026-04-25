import Link from "next/link";
import { topics } from "@/lib/data";
import TopicCard from "@/components/TopicCard";

const difficultyLabel = { accessible: "Accessible", moderate: "Moderate", challenging: "Challenging" };

export default function TopicsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">

      <div>
        <h1 className="text-xl font-semibold text-slate-900">Unit 1 Topics</h1>
        <p className="text-sm text-slate-500 mt-1">All 4 topics — key concepts, exam tips, common mistakes, and required equations.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {topics.map((t) => <TopicCard key={t.id} topic={t} />)}
      </div>

      {/* Reference table */}
      <section>
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">Quick reference</h2>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-xs text-slate-500 uppercase tracking-wide">
                <th className="text-left px-4 py-2.5">Topic</th>
                <th className="text-left px-4 py-2.5 hidden sm:table-cell">Difficulty</th>
                <th className="text-left px-4 py-2.5">Key concept</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topics.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-2.5">
                    <Link href={`/topics/${t.id}`} className={`font-medium hover:underline ${t.colorClass}`}>
                      T{t.id}: {t.shortName}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5 text-slate-500 hidden sm:table-cell">{difficultyLabel[t.topicDifficulty]}</td>
                  <td className="px-4 py-2.5 text-slate-400 text-xs">{t.keyConcepts[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
