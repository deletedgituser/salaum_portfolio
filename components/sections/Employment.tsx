import { employment } from "@/data/employment";
import { formatDateRange } from "@/lib/format";
import { EmptyState } from "@/components/ui/EmptyState";
import { EmployerLogo } from "@/components/ui/EmployerLogo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";

export function Employment() {
  return (
    <Section
      id="employment"
      eyebrow="Experience"
      title="Employment History"
      description="Roles and teams I have contributed to."
    >
      {employment.length === 0 ? (
        <EmptyState>Employment entries will appear here soon.</EmptyState>
      ) : (
        <ol className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
          {employment.map((entry, index) => (
            <li key={entry.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[34px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-surface sm:-left-[42px]"
              >
                <span className="h-2 w-2 rounded-full bg-accent-gold" />
              </span>

              <Reveal delay={index * 60}>
                <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold">{entry.role}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formatDateRange(entry.startDate, entry.endDate)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-start gap-3">
                    <EmployerLogo
                      src={entry.logoSrc}
                      alt={entry.logoAlt}
                      name={entry.employer}
                    />
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {entry.employer}
                      {entry.location ? ` — ${entry.location}` : ""}
                    </p>
                  </div>

                  {entry.achievements && entry.achievements.length > 0 ? (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                      {entry.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex}>{achievement}</li>
                      ))}
                    </ul>
                  ) : null}

                  {entry.tags && entry.tags.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <li key={tag}>
                          <Tag>{tag}</Tag>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}
