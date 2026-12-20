import Link from "next/link";
import type { Module } from "@/data/modules";

export default function ModuleCard({ module }: { module: Module }) {
  return (
    <Link
      href={`/modules/${module.slug}`}
      className="group block border-t border-border py-6 -mx-4 px-4 transition-colors hover:bg-surface"
    >
      <h3 className="text-base font-medium text-foreground transition-colors group-hover:text-foreground">
        {module.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted transition-colors group-hover:text-foreground">
        {module.description}
      </p>
    </Link>
  );
}