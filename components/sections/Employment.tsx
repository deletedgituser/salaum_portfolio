import { employment } from "@/data/employment";
import { formatDateRange } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { EmployerLogo } from "@/components/ui/EmployerLogo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Employment() {
  return (
    <section
      id="employment"
      aria-labelledby="employment-title"
      className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <SectionHeading
          id="employment-title"
          eyebrow="Experience"
          title="Employment History"
          description="Roles and teams I have contributed to."
        />

        {employment.length === 0 ? (
          <EmptyState>Employment entries will appear here soon.</EmptyState>
        ) : (
          <ol className="mt-8 space-y-4">
            {employment.map((entry, index) => (
              <li key={entry.id}>
                <Reveal delay={index * 60}>
                  <Card>
                    <div className="flex gap-4">
                      <EmployerLogo
                        src={entry.logoSrc}
                        alt={entry.logoAlt}
                        name={entry.employer}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <h3 className="text-lg font-semibold">{entry.role}</h3>
                          <p className="text-sm text-muted-foreground">
                            {formatDateRange(entry.startDate, entry.endDate)}
                          </p>
                        </div>
                        <p className="mt-1 text-sm font-medium text-foreground">
                          {entry.employer}
                          {entry.location ? ` — ${entry.location}` : ""}
                        </p>
                        {entry.achievements && entry.achievements.length > 0 ? (
                          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                            {entry.achievements.map((achievement, achievementIndex) => (
                              <li key={achievementIndex}>{achievement}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </Reveal>
    </section>
  );
}
