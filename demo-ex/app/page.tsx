import Link from "next/link";
import { modules } from "@/data/modules";
import ModuleCard from "@/components/ModuleCard";

export default function Home() {
  return (
    <div>
      <section className="py-24">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-24">
          <div className="lg:w-1/2">

            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              Подготовка к демоэкзамену
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Ресурс для подготовки к демонстрационному экзамену по
              специальности 09.02.07, квалификация «Программист». По каждому
              модулю собраны теория, разбор типовых заданий и примеры решений.
              В разделе вариантов можно скачать тренировочные комплекты для
              самостоятельной работы.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium">
              <Link
                href="#modules"
                className="bg-accent px-6 py-3 text-white hover:bg-foreground"
              >
                Перейти к модулям
              </Link>
              <Link
                href="/variants"
                className="text-accent underline underline-offset-4 hover:text-foreground"
              >
                Варианты заданий 
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block lg:w-1/2">
            <svg
              viewBox="0 0 560 440"
              fill="none"
              className="w-full"
              aria-hidden="true"
            >
              <polyline
                points="50,50 140,120 100,190 190,260 150,330"
                fill="none"
                stroke="#003153"
                strokeWidth="1.8"
                strokeOpacity="0.35"
                strokeDasharray="600"
                strokeDashoffset="600"
                className="animate-draw"
              />

              {[
                { x: 50, y: 50, label: "Модуль 1" },
                { x: 140, y: 120, label: "Модуль 2" },
                { x: 100, y: 190, label: "Модуль 3" },
                { x: 190, y: 260, label: "Модуль 4" },
                { x: 150, y: 330, label: "Модуль 5" },
              ].map((node, i) => (
                <g
                  key={node.label}
                  className="animate-node group cursor-pointer"
                  style={{ animationDelay: `${0.3 + i * 0.15}s` }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="24"
                    fill="#92000A"
                    className="node-shadow"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="10"
                    fill="#003153"
                    className="transition-colors duration-300 group-hover:fill-[#92000A]"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="17"
                    fill="none"
                    stroke="#003153"
                    strokeOpacity="0.25"
                    className="transition-colors duration-300 group-hover:stroke-[#92000A] group-hover:stroke-opacity-40"
                  />
                  <text
                    x={node.x + 34}
                    y={node.y + 7}
                    fill="#1c1917"
                    fontSize="20"
                    fontWeight="600"
                    fontFamily="system-ui, sans-serif"
                    className="transition-colors duration-300 group-hover:fill-[#92000A]"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      <section id="modules" className="pb-24">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">
          Модули
        </h2>
        <div className="mt-6">
          {modules.map((module) => (
            <ModuleCard key={module.slug} module={module} />
          ))}
        </div>
      </section>
    </div>
  );
}