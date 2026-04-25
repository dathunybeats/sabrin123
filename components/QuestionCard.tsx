"use client";

import { useState } from "react";

export interface Question {
  id: string;
  year: number;
  questionNumber: number;
  partLabel: string;
  questionText: string;
  marks: number;
  topicId: number;
  markScheme: string;
  guidance: string;
}

function splitQuestionText(text: string, partLabel: string) {
  if (!partLabel) return { context: "", question: text.trim() };
  const idx = text.indexOf(partLabel);
  if (idx === -1) return { context: "", question: text.trim() };
  return {
    context: text.slice(0, idx).trim(),
    question: text.slice(idx).trim(),
  };
}

function cleanText(text: string): string {
  return text
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

export default function QuestionCard({
  q,
  forceReveal = false,
}: {
  q: Question;
  forceReveal?: boolean;
}) {
  const [localRevealed, setLocalRevealed] = useState(false);
  const revealed = forceReveal || localRevealed;

  const { context, question } = splitQuestionText(q.questionText, q.partLabel);
  const hasMS = q.markScheme && q.markScheme.trim().length > 0;

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      {/* Meta row */}
      <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border-b border-slate-100">
        <span className="text-xs font-mono font-bold text-slate-800">
          Q{q.questionNumber}{q.partLabel}
        </span>
        <span className="text-slate-300">·</span>
        <span className="text-xs text-slate-500">{q.year}</span>
        <span className="text-slate-300">·</span>
        <span className="text-xs text-slate-500">
          {q.marks} {q.marks === 1 ? "mark" : "marks"}
        </span>
        <div className="flex-1" />
        <a
          href={`/papers/${q.year}-qp.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
        >
          PDF ↗
        </a>
      </div>

      {/* Context line (shared intro for the question) */}
      {context && (
        <div className="px-4 pt-3 pb-0">
          <p className="text-xs text-slate-400 italic leading-relaxed">
            {cleanText(context)}
          </p>
        </div>
      )}

      {/* Question text */}
      <div className="px-4 py-3">
        <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
          {cleanText(question || q.questionText)}
        </p>
      </div>

      {/* Mark scheme */}
      <div className="border-t border-slate-100">
        {revealed ? (
          <div className="px-4 py-3 space-y-3 bg-green-50 border-t-2 border-green-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                Mark Scheme
              </span>
              {!forceReveal && (
                <button
                  onClick={() => setLocalRevealed(false)}
                  className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Hide ↑
                </button>
              )}
            </div>

            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {hasMS ? cleanText(q.markScheme) : "Refer to the mark scheme PDF for the full answer."}
            </p>

            {q.guidance && q.guidance.trim() && (
              <div className="pt-2 border-t border-green-200">
                <span className="text-xs font-semibold text-green-600">Examiner notes · </span>
                <span className="text-xs text-slate-500 leading-relaxed">
                  {cleanText(q.guidance)}
                </span>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => setLocalRevealed(true)}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors text-left"
          >
            <span className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-xs leading-none">
              ?
            </span>
            Show mark scheme
          </button>
        )}
      </div>
    </div>
  );
}
