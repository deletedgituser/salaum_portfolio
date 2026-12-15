import { employment } from "@/data/employment";
import { formatDateRange } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { EmployerLogo } from "@/components/ui/EmployerLogo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";

export function Employment() {
  return (
    <Section id="employment" title="Employment History">
      {employment.length === 0 ? (
        <EmptyState>Employment entries will appear here soon.</EmptyState>
      ) : (
        <ol className="space-y-4">
          {employment.map((entry, index) => (
            <li key={entry.id}>
              <Reveal delay={index * 60}>
                <Card>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold">{entry.role}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formatDateRange(entry.startDate, entry.endDate)}
                    </p>
                  </div>

                  <div className="mt-2 flex items-center gap-3">
                    <EmployerLogo
                      src={entry.logoSrc}
                      alt={entry.logoAlt}
                      name={entry.employer}
                    />
                    <p className="text-sm font-medium text-foreground">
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
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {entry.tags.slice(0, 3).map((tag) => (
                        <li key={tag}>
                          <Tag>{tag}</Tag>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}
