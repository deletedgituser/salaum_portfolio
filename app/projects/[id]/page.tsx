import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageTransition } from "@/components/layout/PageTransition";
import { ArchitectureShowcase } from "@/components/projects/ArchitectureShowcase";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Tag } from "@/components/ui/Tag";
import { SystemFeatures } from "@/components/ui/SystemFeatures";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return { title: `Project not found — ${profile.name}` };
  }

  return {
    title: `${project.title} — ${profile.name}`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return (
    <PageTransition>
      <div>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/#projects" },
            { label: project.title },
          ]}
        />

        <article className="mt-8 max-w-3xl">
          {project.role ? (
            <p className="text-sm font-medium text-muted-foreground">
              {project.role}
            </p>
          ) : null}
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            {project.title}
          </h1>

          {project.imageSrc ? (
            <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface-muted">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt ?? project.title}
                width={1200}
                height={675}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="media-fallback mt-6 aspect-video w-full rounded-2xl"
            />
          )}

          <p className="mt-6 text-base leading-7 text-muted-foreground">
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 ? (
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
              {project.highlights.slice(0, 4).map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}

          {project.tags && project.tags.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.slice(0, 3).map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          ) : null}

          {project.confidentialNote ? (
            <p className="mt-4 text-sm text-muted-foreground">
              {project.confidentialNote}
            </p>
          ) : null}

          {project.url || project.repoUrl ? (
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Live site ↗
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Source ↗
                </a>
              ) : null}
            </div>
          ) : null}
        </article>

        <ArchitectureShowcase architecture={project.architecture} />
        <SystemFeatures features={project.features} />
        <ProjectGallery items={project.gallery} />
      </div>
      </div>
    </PageTransition>
  );
}
