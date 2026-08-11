"use client";

import Link from "next/link";
import { useDictionary, useLocale } from "@/components/i18n/locale-provider";
import { usePerspective } from "@/components/perspective/perspective-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ProjectSummary } from "@/content/projects";
import { localePath } from "@/lib/i18n";

const STACK_PREVIEW_LIMIT = 4;

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const { perspective } = usePerspective();
  const locale = useLocale();
  const dict = useDictionary();
  const extraStackCount = project.stack.length - STACK_PREVIEW_LIMIT;

  return (
    <Link href={localePath(locale, `/projects/${project.slug}`)} className="block h-full">
      <Card interactive className="flex h-full flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline">{dict.projects.types[project.type]}</Badge>
          {project.status === "in-progress" && (
            <Badge variant="accent">{dict.common.inProgress}</Badge>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm text-muted">{project.pitch[perspective]}</p>
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.stack.slice(0, STACK_PREVIEW_LIMIT).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {extraStackCount > 0 && <Badge>+{extraStackCount}</Badge>}
        </div>
      </Card>
    </Link>
  );
}
