"use client";

import { useState } from "react";
import QuestionCard, { type Question } from "./QuestionCard";

const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export default function PracticeView({ questions }: { questions: Question[] }) {
  const [selectedYears, setSelectedYears] = useState<number[]>(YEARS);
  const [revealAll, setRevealAll] = useState(false);

  const toggleYear = (y: number) =>
    setSelectedYears((prev) =>
      prev.includes(y) ? prev.filter((x) => x !== y) : [...prev, y]
    );

  const filtered = questions.filter((q) => selectedYears.includes(q.year));
  const countForYear = (y: number) => questions.filter((q) => q.year === y).length;

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Filter by year</span>
          <div className="flex gap-3 text-xs">
            <button onClick={() => setSelectedYears(YEARS)} className="text-blue-600 hover:underline">
              All
            </button>
            <button onClick={() => setSelectedYears([])} className="text-slate-400 hover:underline">
              None
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {YEARS.map((y) => {
            const active = selectedYears.includes(y);
            const n = countForYear(y);
            if (!n) return null;
            return (
              <button
                key={y}
                onClick={() => toggleYear(y)}
                className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
                  active
                    ? "bg-slate-800 border-slate-800 text-white"
                    : "bg-white border-slate-200 text-slate-500 hover:border-slate-400"
                }`}
              >
                {y} <span className="opacity-60">({n})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary bar */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs text-slate-400">
          {filtered.length} question{filtered.length !== 1 ? "s" : ""}
          {filtered.length !== questions.length && ` of ${questions.length}`}
        </span>
        <button
          onClick={() => setRevealAll((r) => !r)}
          className="text-xs text-slate-500 border border-slate-200 rounded px-2.5 py-1 hover:bg-slate-50 transition-colors"
        >
          {revealAll ? "Collapse all" : "Reveal all answers"}
        </button>
      </div>

      {/* Questions */}
      {filtered.length === 0 ? (
        <div className="text-center py-10 text-sm text-slate-400">
          No questions for the selected years.
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((q) => (
            <QuestionCard key={q.id} q={q} forceReveal={revealAll} />
          ))}
        </div>
      )}
    </div>
  );
}
