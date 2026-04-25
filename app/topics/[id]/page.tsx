import { notFound } from "next/navigation";
import Link from "next/link";
import { topics, getPapersForTopic } from "@/lib/data";
import PaperCard from "@/components/PaperCard";
import PracticeView from "@/components/PracticeView";
import allQuestions from "@/lib/questions.json";
import type { Question } from "@/components/QuestionCard";

const difficultyLabel = {
  accessible: { label: "Accessible", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  moderate: { label: "Moderate", color: "text-amber-700 bg-amber-50 border-amber-200" },
  challenging: { label: "Challenging", color: "text-orange-700 bg-orange-50 border-orange-200" },
};

export function generateStaticParams() {
  return topics.map((t) => ({ id: String(t.id) }));
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const topic = topics.find((t) => t.id === Number(id));
  if (!topic) notFound();

  const relatedPapers = getPapersForTopic(topic.id);
  const diff = difficultyLabel[topic.topicDifficulty];
  const topicQuestions = (allQuestions as Question[]).filter(
    (q) => q.topicId === topic.id
  );

  const prevTopic = topics.find((t) => t.id === topic.id - 1);
  const nextTopic = topics.find((t) => t.id === topic.id + 1);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400">
        <Link href="/topics" className="hover:text-slate-600 transition-colors">Topics</Link>
        <span>/</span>
        <span className="text-slate-600">T{topic.id}: {topic.shortName}</span>
      </nav>

      {/* Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded border ${topic.bgClass} ${topic.borderClass} ${topic.colorClass}`}>
            Topic {topic.id}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded border ${diff.color}`}>
            {diff.label}
          </span>
          <span className="text-xs px-2 py-0.5 rounded border border-slate-200 text-slate-500 bg-slate-50">
            Unit 1
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-slate-900">{topic.name}</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">

          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-3">Key concepts</h2>
            <ol className="space-y-2">
              {topic.keyConcepts.map((concept, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className={`text-xs font-mono font-bold mt-0.5 ${topic.colorClass} shrink-0`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {concept}
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-3">Exam tips</h2>
            <ul className="space-y-2.5">
              {topic.examTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-blue-500 shrink-0 mt-0.5">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-3">Common mistakes</h2>
            <ul className="space-y-2.5">
              {topic.commonMistakes.map((m, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-rose-500 shrink-0 mt-0.5">✕</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>

          {topic.requiredEquations.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <h2 className="text-sm font-semibold text-slate-700 mb-3">Required equations</h2>
              <div className="space-y-2">
                {topic.requiredEquations.map((eq, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded px-3 py-2 font-mono text-sm text-slate-700">
                    {eq}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Practice Questions */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-700">
                Practice questions
                <span className="ml-2 text-xs font-normal text-slate-400">
                  {topicQuestions.length} from past papers
                </span>
              </h2>
            </div>
            {topicQuestions.length > 0 ? (
              <PracticeView questions={topicQuestions} />
            ) : (
              <div className="bg-white border border-slate-200 rounded-lg p-5 text-sm text-slate-400">
                Questions for this topic span multiple topics in the papers — browse by paper instead.
              </div>
            )}
          </div>

        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3">
              Papers with heavy {topic.shortName} content
            </h3>
            {relatedPapers.length > 0 ? (
              <div className="space-y-3">
                {relatedPapers.map((p) => (
                  <PaperCard key={p.year} paper={p} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">This topic appears across all papers.</p>
            )}
          </div>
          <Link
            href="/papers"
            className="block w-full py-2 px-3 rounded border border-slate-200 text-center text-sm text-slate-500 hover:bg-slate-50 transition-colors"
          >
            All papers →
          </Link>
        </div>
      </div>

      {/* Topic nav */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-200">
        {prevTopic ? (
          <Link href={`/topics/${prevTopic.id}`} className="text-sm text-slate-400 hover:text-slate-700 transition-colors">
            ← T{prevTopic.id}: {prevTopic.shortName}
          </Link>
        ) : <span />}
        {nextTopic ? (
          <Link href={`/topics/${nextTopic.id}`} className="text-sm text-slate-400 hover:text-slate-700 transition-colors">
            T{nextTopic.id}: {nextTopic.shortName} →
          </Link>
        ) : <span />}
      </div>

    </div>
  );
}
