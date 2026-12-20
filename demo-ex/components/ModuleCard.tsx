import Link from "next/link";
import type { Module } from "@/data/modules";

export default function ModuleCard({ module }: { module: Module }) {
  return (
    <Link
      href={`/modules/${module.slug}`}
      className="group block border-t border-border py-8 hover:border-accent"
    >
      <h3 className="text-xl font-semibold tracking-tight text-foreground group-hover:text-accent">
        {module.title}
      </h3>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        {module.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">
        Читать теорию
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}