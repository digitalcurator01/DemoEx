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
    <div className="max-w-3xl border border-border p-8">
      <p className="text-lg font-semibold text-foreground">{title}</p>
      <p className="mt-3 text-base leading-relaxed text-muted">
        {description}
      </p>

      <textarea
        value={code}
        onChange={(e) => {
          setCode(e.target.value);
          setChecked(false);
        }}
        spellCheck={false}
        rows={10}
        className="mt-5 w-full resize-y border border-border bg-[#0f1a24] p-5 font-mono text-sm leading-relaxed text-[#e8eef3] outline-none focus:border-accent"
      />

      <div className="mt-5 flex flex-wrap items-center gap-6 text-base">
        <button
          type="button"
          onClick={check}
          className="bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-foreground"
        >
          Проверить
        </button>
        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          className="text-sm font-medium text-accent underline underline-offset-4 hover:text-foreground"
        >
          {showSolution ? "Скрыть решение" : "Показать решение"}
        </button>
      </div>

      {checked && (
        <div
          className={`mt-5 border-l-4 pl-4 text-base leading-relaxed ${
            isCorrect ? "border-accent text-accent" : "border-danger text-danger"
          }`}
        >
          {isCorrect
            ? "Верно. Все обязательные элементы таблицы на месте."
            : "Пока не всё верно. Сверьтесь с условием: должны быть первичный ключ order_item_id, три внешних ключа (order_id, product_id, size_id), quantity с CHECK (quantity > 0) и price с NUMERIC(10, 2) и CHECK (price >= 0)."}
        </div>
      )}

      {showSolution && (
        <pre className="mt-5 overflow-x-auto border-l-4 border-accent bg-[#0f1a24] p-5 text-sm leading-relaxed text-[#e8eef3]">
          <code className="font-mono">{solution}</code>
        </pre>
      )}
    </div>
  );
}