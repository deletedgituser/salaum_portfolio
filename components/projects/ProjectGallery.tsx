"use client";

import Image from "next/image";
import { useState } from "react";
import type {
  ArchitectureCategory,
  ProjectGalleryItem,
} from "@/lib/types";

const CATEGORY_LABELS: Record<ArchitectureCategory, string> = {
  idea: "Implementation Idea",
  architecture: "Architecture",
  frontend: "Frontend",
  backend: "Backend",
};

interface ProjectGalleryProps {
  items?: ProjectGalleryItem[];
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const [failed, setFailed] = useState<string[]>([]);

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="gallery-title" className="mt-10">
      <h2
        id="gallery-title"
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Visuals
      </h2>

      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        {items.map((item) => {
          const hasFailed = failed.includes(item.id);

          return (
            <figure
              key={item.id}
              className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
            >
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface-muted">
                {hasFailed ? (
                  <div
                    role="img"
                    aria-label={item.alt}
                    className="media-fallback flex h-full w-full items-center justify-center p-4"
                  >
                    <span className="text-center text-sm font-medium text-muted-foreground">
                      {item.alt}
                    </span>
                  </div>
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={1200}
                    height={675}
                    className="h-full w-full object-contain"
                    onError={() =>
                      setFailed((current) =>
                        current.includes(item.id)
                          ? current
                          : [...current, item.id],
                      )
                    }
                  />
                )}
              </div>

              <figcaption className="mt-3">
                <span className="block text-xs font-medium text-muted-foreground">
                  {CATEGORY_LABELS[item.category]}
                </span>
                <span className="mt-1 block text-sm leading-6 text-foreground">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
