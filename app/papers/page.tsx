import { papers } from "@/lib/data";
import PaperCard from "@/components/PaperCard";

export default function PapersPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">

      <div>
        <h1 className="text-xl font-semibold text-slate-900">Past Papers</h1>
        <p className="text-sm text-slate-500 mt-1">Edexcel AS Chemistry · Paper 1 (8CH0/01) · June 2016 – June 2024</p>
      </div>

      {/* All by year */}
      <section>
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">All papers</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[...papers].reverse().map((p) => (
            <PaperCard key={p.year} paper={p} />
          ))}
        </div>
      </section>

      {/* By difficulty */}
      <section className="space-y-6">
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">By difficulty</h2>

        {[
          {
            label: "Accessible",
            color: "text-emerald-700",
            dot: "bg-emerald-500",
            sub: "Good for building foundations",
            items: papers.filter((p) => p.difficulty === "easy"),
          },
          {
            label: "Moderate",
            color: "text-amber-700",
            dot: "bg-amber-500",
            sub: "Standard exam difficulty",
            items: papers.filter((p) => p.difficulty === "medium"),
          },
          {
            label: "Challenging",
            color: "text-orange-700",
            dot: "bg-orange-500",
            sub: "For strong exam preparation",
            items: papers.filter((p) => p.difficulty === "hard" || p.difficulty === "very-hard"),
          },
        ].map((group) => (
          <div key={group.label}>
            <div className="flex items-center gap-2 mb-3">
              <span className={`w-2 h-2 rounded-full ${group.dot}`} />
              <span className={`text-sm font-medium ${group.color}`}>{group.label}</span>
              <span className="text-xs text-slate-400">— {group.sub}</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {group.items.map((p) => (
                <PaperCard key={p.year} paper={p} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Paper info */}
      <section className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
        <div className="px-4 py-3">
          <h3 className="text-sm font-semibold text-slate-700 mb-2">Paper 1 structure</h3>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1 text-sm text-slate-500">
            <span>80 marks total</span>
            <span>1 hour 30 minutes</span>
            <span>Section A: Multiple choice</span>
            <span>Section B: Short and extended answers</span>
            <span>Topics 1–5 and 7–8</span>
          </div>
        </div>
        <div className="px-4 py-3">
          <h3 className="text-sm font-semibold text-slate-700 mb-2">How to use these papers</h3>
          <ol className="space-y-1 text-sm text-slate-500 list-decimal list-inside">
            <li>Attempt the QP under timed conditions (no notes, no interruptions)</li>
            <li>Mark immediately using the MS — note every point missed</li>
            <li>Look up weak topics in the Topics section</li>
            <li>Re-attempt similar questions one week later to confirm retention</li>
          </ol>
        </div>
      </section>

    </div>
  );
}
