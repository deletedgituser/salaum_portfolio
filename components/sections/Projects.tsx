import Image from "next/image";
import { projects } from "@/data/projects";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <SectionHeading
          id="projects-title"
          eyebrow="Work"
          title="Projects"
          description="A selection of things I have built and shipped."
        />

        {projects.length === 0 ? (
          <EmptyState>Project entries will appear here soon.</EmptyState>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {projects.map((project, index) => {
              const href = project.url ?? project.repoUrl;
              return (
                <Reveal key={project.id} delay={index * 60}>
                  <Card className="flex h-full flex-col overflow-hidden">
                    {project.imageSrc ? (
                      <div className="-mx-5 -mt-5 mb-4 aspect-video overflow-hidden bg-surface-muted">
                        {href ? (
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
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                        )}
                      </div>
                    ) : null}

                    <h3 className="text-lg font-semibold">{project.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                      {project.description}
                    </p>

                    {project.tags && project.tags.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-accent/40 px-2.5 py-1 text-xs font-medium text-accent"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {project.url || project.repoUrl ? (
                      <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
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
                  </Card>
                </Reveal>
              );
            })}
          </div>
        )}
      </Reveal>
    </section>
  );
}
