import Link from "next/link";
import { modules } from "@/data/modules";
import ModuleCard from "@/components/ModuleCard";

export default function Home() {
  return (
    <div>
      <section className="py-20">
        <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Подготовка к демонстрационному экзамену
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          Ресурс для подготовки к демонстрационному экзамену по специальности
          09.02.07 «Информационные системы и программирование», квалификация
          «Программист». По каждому модулю собраны
          теория, разбор типовых заданий и примеры решений. В разделе вариантов
          можно скачать тренировочные комплекты для самостоятельной работы.
        </p>
        <div className="mt-8 flex items-center gap-6 text-sm">
          <Link
            href="#modules"
            className="text-foreground underline underline-offset-4 transition-colors hover:text-muted"
          >
            Перейти к модулям
          </Link>
          <Link
            href="/variants"
            className="text-muted transition-colors hover:text-foreground"
          >
            Варианты заданий
          </Link>
        </div>
      </section>

      <section id="modules" className="pb-20">
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted">
          Модули
        </h2>
        <div className="mt-4">
          {modules.map((module) => (
            <ModuleCard key={module.slug} module={module} />
          ))}
        </div>
      </section>
    </div>
  );
}