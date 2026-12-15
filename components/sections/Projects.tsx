import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";

function ProjectMedia({
  project,
  priority = false,
}: {
  project: (typeof projects)[number];
  priority?: boolean;
}) {
  const href = `/projects/${project.id}`;

  if (!project.imageSrc) {
    return (
      <Link
        href={href}
        transitionTypes={["nav-forward"]}
        aria-label={`View ${project.title}`}
        className="media-fallback flex h-full w-full items-center justify-center p-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      >
        <span className="text-center text-sm font-medium text-muted-foreground">
          {project.title}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      transitionTypes={["nav-forward"]}
      aria-label={`View ${project.title}`}
      className="group block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
    >
      <Image
        src={project.imageSrc}
        alt={project.imageAlt ?? project.title}
        width={1200}
        height={675}
        priority={priority}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
      />
    </Link>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      {projects.length === 0 ? (
        <EmptyState>Project entries will appear here soon.</EmptyState>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 60}
              className={`h-full ${project.featured ? "md:col-span-2" : ""}`}
            >
              <Card
                padding="none"
                className="flex h-full flex-col overflow-hidden"
              >
                <div className="aspect-video w-full overflow-hidden bg-surface-muted">
                  <ProjectMedia project={project} priority={index === 0} />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-base font-semibold">
                      <Link
                        href={`/projects/${project.id}`}
                        transitionTypes={["nav-forward"]}
                        className="rounded-sm underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    {project.role ? (
                      <span className="text-sm text-muted-foreground">
                        {project.role}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 ? (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                      {project.highlights.slice(0, 4).map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}

                  {project.tags && project.tags.length > 0 ? (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <li key={tag}>
                          <Tag>{tag}</Tag>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {project.confidentialNote ? (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {project.confidentialNote}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium">
                    <Link
                      href={`/projects/${project.id}`}
                      transitionTypes={["nav-forward"]}
                      className="rounded-sm text-accent underline-offset-4 transition-opacity hover:underline hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      View project <span aria-hidden="true">→</span>
                    </Link>
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm text-accent underline-offset-4 transition-opacity hover:underline hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Live site ↗
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm text-accent underline-offset-4 transition-opacity hover:underline hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Source ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}
