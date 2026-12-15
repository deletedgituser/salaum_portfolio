import { academics } from "@/data/academics";
import { formatDateRange } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Academics() {
  return (
    <section
      id="academics"
      aria-labelledby="academics-title"
      className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <SectionHeading
          id="academics-title"
          eyebrow="Education"
          title="Academic Background"
          description="Where I studied and what I focused on."
        />

        {academics.length === 0 ? (
          <EmptyState>Education entries will appear here soon.</EmptyState>
        ) : (
          <ol className="mt-8 space-y-4">
            {academics.map((entry, index) => (
              <li key={entry.id}>
                <Reveal delay={index * 60}>
                  <Card>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-lg font-semibold">{entry.credential}</h3>
                      <p className="text-sm text-muted-foreground">
                        {formatDateRange(entry.startDate, entry.endDate)}
                      </p>
                    </div>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {entry.institution}
                      {entry.field ? ` — ${entry.field}` : ""}
                    </p>
                    {entry.details && entry.details.length > 0 ? (
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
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
      </Reveal>
    </section>
  );
}
