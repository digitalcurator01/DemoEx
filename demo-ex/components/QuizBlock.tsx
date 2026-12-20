"use client";

import { useState } from "react";

export default function QuizBlock({
  question,
  options,
  correctIndex,
  explanation,
}: {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="max-w-3xl border border-border p-6">
      <p className="text-base font-medium text-foreground">{question}</p>
      <div className="mt-4 space-y-2">
        {options.map((option, i) => {
          const isSelected = selected === i;
          const isCorrect = i === correctIndex;
          const showResult = selected !== null;

          let className =
            "block w-full border border-border px-4 py-3 text-left text-sm transition-colors ";
          if (!showResult) {
            className += "hover:border-foreground";
          } else if (isCorrect) {
            className += "border-foreground bg-surface text-foreground";
          } else if (isSelected && !isCorrect) {
            className += "border-foreground text-muted line-through";
          } else {
            className += "text-muted";
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              disabled={showResult}
              className={className}
            >
              {option}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className="mt-4 border-l-2 border-foreground pl-4 text-sm leading-relaxed text-muted">
          {selected === correctIndex ? "Верно. " : "Неверно. "}
          {explanation}
        </div>
      )}
    </div>
  );
}