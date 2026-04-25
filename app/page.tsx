import Link from "next/link";
import { papers, topics, difficultyConfig } from "@/lib/data";
import PaperCard from "@/components/PaperCard";
import TopicCard from "@/components/TopicCard";

export default function HomePage() {
  const easyPapers = papers.filter((p) => p.difficultyScore <= 1);
  const medPapers = papers.filter((p) => p.difficultyScore === 2);
  const hardPapers = papers.filter((p) => p.difficultyScore >= 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">

      {/* Page header */}
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Edexcel AS Chemistry · Unit 1</h1>
        <p className="text-sm text-slate-500 mt-1">June 2016 – June 2024 · 9 papers · 4 topics · 80 marks · 1h 30min</p>
      </div>

      {/* Study order */}
      <section>
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">Suggested study order</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="text-xs font-medium text-emerald-700 mb-2">① Start here</div>
            <div className="space-y-1.5">
              {easyPapers.map((p) => (
                <div key={p.year} className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">{p.year}</span>
                  <span className={`text-xs ${difficultyConfig[p.difficulty].color}`}>{difficultyConfig[p.difficulty].label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="text-xs font-medium text-amber-700 mb-2">② Build up</div>
            <div className="space-y-1.5">
              {medPapers.map((p) => (
                <div key={p.year} className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">{p.year}</span>
                  <span className={`text-xs ${difficultyConfig[p.difficulty].color}`}>{difficultyConfig[p.difficulty].label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="text-xs font-medium text-orange-700 mb-2">③ Exam ready</div>
            <div className="space-y-1.5">
              {hardPapers.map((p) => (
                <div key={p.year} className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">{p.year}</span>
                  <span className={`text-xs ${difficultyConfig[p.difficulty].color}`}>{difficultyConfig[p.difficulty].label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent papers */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Recent papers</h2>
          <Link href="/papers" className="text-xs text-blue-600 hover:underline">View all</Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {[...papers].reverse().slice(0, 3).map((p) => (
            <PaperCard key={p.year} paper={p} />
          ))}
        </div>
      </section>

      {/* Topics */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Topics</h2>
          <Link href="/topics" className="text-xs text-blue-600 hover:underline">View all</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {topics.map((t) => (
            <TopicCard key={t.id} topic={t} />
          ))}
        </div>
      </section>

      {/* Exam tips */}
      <section>
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">Key reminders</h2>
        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
          {[
            ["Show all working", "Method marks are given even when the final answer is wrong."],
            ["Use the mark scheme", "After every paper, read every mark point — not just the ones you missed."],
            ["Command words matter", "'State', 'explain', and 'suggest' each require a different level of detail."],
            ["Moles appear every year", "Drill calculation questions until they are automatic."],
            ["Equations from memory", "The data sheet does not cover everything — know what you must memorise."],
          ].map(([title, detail]) => (
            <div key={title} className="flex gap-4 px-4 py-3">
              <span className="text-sm font-medium text-slate-700 w-44 shrink-0">{title}</span>
              <span className="text-sm text-slate-500">{detail}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
