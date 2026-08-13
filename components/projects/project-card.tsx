"use client";

import Image from "next/image";
import Link from "next/link";
import { useDictionary, useLocale } from "@/components/i18n/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getDisplayStatus, type ProjectSummary } from "@/content/projects";
import { cn } from "@/lib/cn";
import { COVER_ICON_BY_TYPE, getCoverGradient } from "@/lib/covers";
import { localePath } from "@/lib/i18n";

const STACK_PREVIEW_LIMIT = 3;

export function ProjectCard({
  project,
  size = "md",
}: {
  project: ProjectSummary;
  /** "lg" gives the card a taller cover and a slightly bigger heading in a featured grid. */
  size?: "lg" | "md";
}) {
  const locale = useLocale();
  const dict = useDictionary();
  const extraStackCount = project.stack.length - STACK_PREVIEW_LIMIT;
  const thumbnail = project.screenshots[0];
  const displayStatus = getDisplayStatus(project);
  const gradient = getCoverGradient(project.slug);
  const CoverIcon = COVER_ICON_BY_TYPE[project.type];

  return (
    <Link href={localePath(locale, `/projects/${project.slug}`)} className="block h-full">
      <Card
        interactive
        className={cn(
          "group flex h-full flex-col gap-4 overflow-hidden p-0 transition-transform duration-200 hover:-translate-y-0.5",
        )}
      >
        <div
          className={cn(
            "relative flex items-center justify-center overflow-hidden p-5 sm:p-6",
            size === "lg" ? "aspect-[16/10]" : "aspect-video",
          )}
          style={{ background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})` }}
        >
          <div className="cover-grid absolute inset-0 opacity-[0.15]" aria-hidden="true" />
          <CoverIcon
            className="absolute -right-5 -bottom-5 h-28 w-28 text-white/10 sm:h-32 sm:w-32"
            strokeWidth={1.25}
            aria-hidden="true"
          />

          {thumbnail ? (
            <div className="relative w-full max-w-[88%] overflow-hidden rounded-md border border-white/10 bg-[#0b0b0f] shadow-xl shadow-black/40 transition-transform duration-300 group-hover:scale-[1.02]">
              <div className="flex items-center gap-1.5 bg-black/50 px-2.5 py-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-red-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              </div>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={thumbnail.src}
                  alt={thumbnail.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ) : (
            <CoverIcon
              className="relative h-14 w-14 text-white/70 sm:h-16 sm:w-16"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          )}
        </div>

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
