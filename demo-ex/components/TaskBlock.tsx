"use client";

import { useState } from "react";

export default function TaskBlock({
  title,
  description,
  starterCode,
  solution,
}: {
  title: string;
  description: string;
  starterCode: string;
  solution: string;
}) {
  const [code, setCode] = useState(starterCode);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  function normalize(s: string) {
    return s
      .toLowerCase()
      .replace(/--.*$/gm, "")
      .replace(/\s+/g, " ")
      .replace(/;+/g, ";")
      .trim();
  }

  function check() {
    const user = normalize(code);
    const correct = normalize(solution);
    // Проверяем по набору ключевых фрагментов, а не строгим равенством,
    // чтобы допускать разный порядок полей и пробелы.
    const required = [
      "create table",
      "order_items",
      "order_item_id serial primary key",
      "order_id integer not null references public.orders(order_id)",
      "product_id integer not null references public.products(product_id)",
      "size_id integer not null references public.sizes(size_id)",
      "quantity integer not null check (quantity > 0)",
      "price numeric(10, 2) not null check (price >= 0)",
    ];
    const ok = required.every((frag) => user.includes(frag));
    setIsCorrect(ok);
    setChecked(true);
    if (!ok) setShowSolution(false);
  }

  return (
    <div className="max-w-3xl border border-border p-6">
      <p className="text-base font-medium text-foreground">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

      <textarea
        value={code}
        onChange={(e) => {
          setCode(e.target.value);
          setChecked(false);
        }}
        spellCheck={false}
        rows={10}
        className="mt-4 w-full resize-y border border-border bg-background p-4 font-mono text-sm leading-relaxed text-foreground outline-none focus:border-foreground"
      />

      <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
        <button
          type="button"
          onClick={check}
          className="border border-foreground px-4 py-2 text-foreground transition-colors hover:bg-surface"
        >
          Проверить
        </button>
        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          className="text-foreground underline underline-offset-4 transition-colors hover:text-muted"
        >
          {showSolution ? "Скрыть решение" : "Показать решение"}
        </button>
      </div>

      {checked && (
        <div
          className={`mt-4 border-l-2 pl-4 text-sm leading-relaxed ${
            isCorrect ? "border-foreground text-foreground" : "border-foreground text-muted"
          }`}
        >
          {isCorrect
            ? "Верно. Все обязательные элементы таблицы на месте."
            : "Пока не всё верно. Сверьтесь с условием: должны быть первичный ключ order_item_id, три внешних ключа (order_id, product_id, size_id), quantity с CHECK (quantity > 0) и price с NUMERIC(10, 2) и CHECK (price >= 0)."}
        </div>
      )}

      {showSolution && (
        <pre className="mt-4 overflow-x-auto border border-border bg-surface p-4 text-sm leading-relaxed text-foreground">
          <code className="font-mono">{solution}</code>
        </pre>
      )}
    </div>
  );
}