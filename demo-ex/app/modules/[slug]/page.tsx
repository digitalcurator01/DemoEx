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
    <article className="py-16">
      <p className="text-sm uppercase tracking-wider text-muted">Модуль</p>
      <h1 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {module.title}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
        {module.description}
      </p>

      <div className="mt-16 space-y-16">
        {isModule1
          ? module1Theory.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-medium text-foreground">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.blocks.map((block: ContentBlock, i) => {
                    if (block.type === "text") {
                      return (
                        <p
                          key={i}
                          className="max-w-3xl text-base leading-relaxed text-foreground"
                        >
                          {block.value}
                        </p>
                      );
                    }
                    if (block.type === "note") {
                      return (
                        <div
                          key={i}
                          className="max-w-3xl border-l-2 border-foreground pl-4 text-sm leading-relaxed text-muted"
                        >
                          {block.value}
                        </div>
                      );
                    }
                    if (block.type === "code") {
                      return (
                        <pre
                          key={i}
                          className="max-w-3xl overflow-x-auto border border-border bg-surface p-4 text-sm leading-relaxed text-foreground"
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
                          className="block max-w-3xl border border-border p-4 transition-colors hover:border-foreground"
                        >
                          <span className="text-sm font-medium text-foreground underline underline-offset-4">
                            {block.label}
                          </span>
                          {block.description && (
                            <span className="mt-1 block text-sm leading-relaxed text-muted">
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
                <h2 className="text-lg font-medium text-foreground">
                  {section.heading}
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground">
                  {section.content}
                </p>
              </section>
            ))}
      </div>
    </article>
  );
}