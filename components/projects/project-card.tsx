"use client";

import Image from "next/image";
import Link from "next/link";
import { useDictionary, useLocale } from "@/components/i18n/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getDisplayStatus, type ProjectSummary } from "@/content/projects";
import { cn } from "@/lib/cn";
import { localePath } from "@/lib/i18n";

const STACK_PREVIEW_LIMIT = 3;

export function ProjectCard({
  project,
  size = "md",
}: {
  project: ProjectSummary;
  /** "lg" gives the card a taller screenshot and a slightly bigger heading in a featured grid. */
  size?: "lg" | "md";
}) {
  const locale = useLocale();
  const dict = useDictionary();
  const extraStackCount = project.stack.length - STACK_PREVIEW_LIMIT;
  const thumbnail = project.screenshots[0];
  const displayStatus = getDisplayStatus(project);

  return (
    <Link href={localePath(locale, `/projects/${project.slug}`)} className="block h-full">
      <Card
        interactive
        className={cn(
          "group flex h-full flex-col gap-4 overflow-hidden p-0 transition-transform duration-200 hover:-translate-y-0.5",
        )}
      >
        {thumbnail && (
          <div>
            <div
              className="flex items-center gap-1.5 border-b border-border/70 bg-surface-hover px-3 py-2"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-amber-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </div>
            <div
              className={cn(
                "relative overflow-hidden bg-surface-hover",
                size === "lg" ? "aspect-[16/10]" : "aspect-video",
              )}
            >
              <Image
                src={thumbnail.src}
                alt={thumbnail.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="outline">{dict.projects.types[project.type]}</Badge>
            {displayStatus !== "done" && (
              <Badge variant="accent">
                {displayStatus === "active" ? dict.common.active : dict.common.inProgress}
              </Badge>
            )}
          </div>

          <div>
            <h3 className={cn("font-semibold", size === "lg" ? "text-xl" : "text-lg")}>
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-muted">{project.pitch.client}</p>
          </div>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {project.stack.slice(0, STACK_PREVIEW_LIMIT).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {extraStackCount > 0 && <Badge>+{extraStackCount}</Badge>}
          </div>
        </div>
      </Card>
    </Link>
  );
}
