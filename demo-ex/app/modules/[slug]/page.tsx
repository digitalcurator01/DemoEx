import { notFound } from "next/navigation";
import { modules } from "@/data/modules";
import { module1Theory, type ContentBlock } from "@/data/module1-theory";
import QuizBlock from "@/components/QuizBlock";
import TaskBlock from "@/components/TaskBlock";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const module = modules.find((m) => m.slug === slug);

  if (!module) {
    notFound();
  }

  const isModule1 = slug === "module-1";

  return (
    <article className="py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        Модуль
      </p>
      <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
        {module.title}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
        {module.description}
      </p>

      <div className="mt-20 space-y-24">
        {isModule1
          ? module1Theory.map((section) => (
              <section key={section.heading}>
                <h2 className="border-b border-border pb-3 text-2xl font-bold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                <div className="mt-6 space-y-5">
                  {section.blocks.map((block: ContentBlock, i) => {
                    if (block.type === "text") {
                      return (
                        <p
                          key={i}
                          className="max-w-3xl text-lg leading-relaxed text-foreground"
                        >
                          {block.value}
                        </p>
                      );
                    }
                    if (block.type === "note") {
                      return (
                        <div
                          key={i}
                          className="max-w-3xl border-l-4 border-accent bg-accent-soft px-6 py-4 text-base leading-relaxed text-accent"
                        >
                          {block.value}
                        </div>
                      );
                    }
                    if (block.type === "code") {
                      return (
                        <pre
                          key={i}
                          className="max-w-4xl overflow-x-auto border-l-4 border-accent bg-[#0f1a24] p-6 text-sm leading-relaxed text-[#e8eef3]"
                        >
                          <code className="font-mono">{block.value}</code>
                        </pre>
                      );
                    }
                    if (block.type === "link") {
                      return (
                        <a
                          key={i}
                          href={block.href}
                          download
                          className="block max-w-3xl border border-accent bg-accent-soft p-5 hover:bg-accent hover:text-white"
                        >
                          <span className="text-base font-semibold">
                            {block.label}
                          </span>
                          {block.description && (
                            <span className="mt-1 block text-sm leading-relaxed opacity-90">
                              {block.description}
                            </span>
                          )}
                        </a>
                      );
                    }
                    if (block.type === "quiz") {
                      return (
                        <QuizBlock
                          key={i}
                          question={block.question}
                          options={block.options}
                          correctIndex={block.correctIndex}
                          explanation={block.explanation}
                        />
                      );
                    }
                    if (block.type === "task") {
                      return (
                        <TaskBlock
                          key={i}
                          title={block.title}
                          description={block.description}
                          starterCode={block.starterCode}
                          solution={block.solution}
                        />
                      );
                    }
                    return null;
                  })}
                </div>
              </section>
            ))
          : module.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="border-b border-border pb-3 text-2xl font-bold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground">
                  {section.content}
                </p>
              </section>
            ))}
      </div>
    </article>
  );
}