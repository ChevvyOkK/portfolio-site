"use client";

import { useState } from "react";
import { useDictionary } from "@/components/i18n/locale-provider";
import { ProjectCard } from "@/components/projects/project-card";
import type { ProjectSummary, ProjectType } from "@/content/projects";
import { cn } from "@/lib/cn";

type ProjectFilterProps = {
  projects: ProjectSummary[];
  /** Types that actually occur in the portfolio — passed in so the copy stays server-side. */
  types: ProjectType[];
};

export function ProjectFilter({ projects, types }: ProjectFilterProps) {
  const [filter, setFilter] = useState<ProjectType | "all">("all");
  const dict = useDictionary();

  const visible = filter === "all" ? projects : projects.filter((p) => p.type === filter);
  const options: { value: ProjectType | "all"; label: string }[] = [
    { value: "all", label: dict.projects.filterAll },
    ...types.map((type) => ({ value: type, label: dict.projects.types[type] })),
  ];

  return (
    <div>
      <div role="group" aria-label={dict.projects.filterLabel} className="flex flex-wrap gap-2">
        {options.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === item.value
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface text-muted hover:bg-surface-hover",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-muted">{dict.projects.empty}</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
