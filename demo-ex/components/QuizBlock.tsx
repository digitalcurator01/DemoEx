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
    <div className="max-w-3xl border border-border p-8">
      <p className="text-lg font-semibold text-foreground">{question}</p>
      <div className="mt-5 space-y-3">
        {options.map((option, i) => {
          const isSelected = selected === i;
          const isCorrect = i === correctIndex;
          const showResult = selected !== null;

          let className =
            "block w-full border border-border px-5 py-4 text-left text-base transition-colors ";
          if (!showResult) {
            className += "hover:border-accent hover:text-accent";
          } else if (isCorrect) {
            className += "border-accent bg-accent-soft text-accent font-medium";
          } else if (isSelected && !isCorrect) {
            className += "border-danger bg-danger/5 text-danger line-through";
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
        <div
          className={`mt-5 border-l-4 pl-4 text-base leading-relaxed ${
            selected === correctIndex
              ? "border-accent text-accent"
              : "border-danger text-danger"
          }`}
        >
          {selected === correctIndex ? "Верно. " : "Неверно. "}
          {explanation}
        </div>
      )}
    </div>
  );
}