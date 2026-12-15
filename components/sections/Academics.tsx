import { academics } from "@/data/academics";
import { formatDateRange } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";

export function Academics() {
  return (
    <Section id="academics" title="Academic Background">
      {academics.length === 0 ? (
        <EmptyState>Education entries will appear here soon.</EmptyState>
      ) : (
        <ol className="space-y-4">
          {academics.map((entry, index) => (
            <li key={entry.id}>
              <Reveal delay={index * 60}>
                <Card>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold">
                      {entry.credential}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {formatDateRange(entry.startDate, entry.endDate)}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-foreground">
                    {entry.institution}
                    {entry.field ? ` — ${entry.field}` : ""}
                  </p>
                  {entry.location ? (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {entry.location}
                    </p>
                  ) : null}
                  {entry.details && entry.details.length > 0 ? (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                      {entry.details.map((detail, detailIndex) => (
                        <li key={detailIndex}>{detail}</li>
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
