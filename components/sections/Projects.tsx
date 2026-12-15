import Image from "next/image";
import { projects } from "@/data/projects";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";

function ProjectLinks({
  url,
  repoUrl,
}: {
  url?: string;
  repoUrl?: string;
}) {
  if (!url && !repoUrl) {
    return null;
  }

  return (
    <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Live site ↗
        </a>
      ) : null}
      {repoUrl ? (
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Source ↗
        </a>
      ) : null}
    </div>
  );
}

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const regular = projects.filter((project) => !project.featured);

  return (
    <Section
      id="projects"
      eyebrow="Work"
      title="Projects"
      description="A selection of things I have built and shipped."
    >
      {projects.length === 0 ? (
        <EmptyState>Project entries will appear here soon.</EmptyState>
      ) : (
        <div className="space-y-4">
          {featured.map((project, index) => {
            const href = project.url ?? project.repoUrl;
            return (
              <Reveal key={project.id} delay={index * 60}>
                <article className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
                  <div className="grid lg:grid-cols-2">
                    <div className="relative aspect-video overflow-hidden bg-surface-muted lg:aspect-auto lg:min-h-[340px]">
                      {project.imageSrc ? (
                        href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${project.title}`}
                            className="group block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                          >
                            <Image
                              src={project.imageSrc}
                              alt={project.imageAlt ?? project.title}
                              width={800}
                              height={450}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                            />
                          </a>
                        ) : (
                          <Image
                            src={project.imageSrc}
                            alt={project.imageAlt ?? project.title}
                            width={800}
                            height={450}
                            className="h-full w-full object-cover"
                          />
                        )
                      ) : (
                        <div
                          aria-hidden="true"
                          className="media-fallback h-full w-full"
                        />
                      )}
                    </div>

                    <div className="flex flex-col p-6 sm:p-8">
                      {project.role ? (
                        <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">
                          {project.role}
                        </p>
                      ) : null}
                      <h3 className="mt-2 text-balance font-serif text-3xl leading-tight tracking-tight">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-base leading-7 text-muted-foreground">
                        {project.description}
                      </p>

                      {project.highlights && project.highlights.length > 0 ? (
                        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                          {project.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      ) : null}

                      {project.tags && project.tags.length > 0 ? (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <li key={tag}>
                              <Tag>{tag}</Tag>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <ProjectLinks
                        url={project.url}
                        repoUrl={project.repoUrl}
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {regular.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {regular.map((project, index) => {
                const href = project.url ?? project.repoUrl;
                return (
                  <Reveal key={project.id} delay={index * 60}>
                    <Card className="flex h-full flex-col overflow-hidden">
                      <div className="-mx-5 -mt-5 mb-4 aspect-video overflow-hidden bg-surface-muted">
                        {project.imageSrc ? (
                          href ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${project.title}`}
                              className="group block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                            >
                              <Image
                                src={project.imageSrc}
                                alt={project.imageAlt ?? project.title}
                                width={800}
                                height={450}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                              />
                            </a>
                          ) : (
                            <Image
                              src={project.imageSrc}
                              alt={project.imageAlt ?? project.title}
                              width={800}
                              height={450}
                              className="h-full w-full object-cover"
                            />
                          )
                        ) : (
                          <div
                            aria-hidden="true"
                            className="media-fallback h-full w-full"
                          />
                        )}
                      </div>

                      {project.role ? (
                        <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">
                          {project.role}
                        </p>
                      ) : null}
                      <h3 className="text-lg font-semibold">
                        {project.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                        {project.description}
                      </p>

                      {project.tags && project.tags.length > 0 ? (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <li key={tag}>
                              <Tag>{tag}</Tag>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <ProjectLinks
                        url={project.url}
                        repoUrl={project.repoUrl}
                      />
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          ) : null}
        </div>
      )}
    </Section>
  );
}
