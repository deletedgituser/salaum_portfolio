import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { EmployerLogo } from "@/components/ui/EmployerLogo";
import { SystemFeatures } from "@/components/ui/SystemFeatures";
import { Tag } from "@/components/ui/Tag";
import { employment } from "@/data/employment";
import { profile } from "@/data/profile";
import { formatDateRange } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return employment.map((entry) => ({ id: entry.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const entry = employment.find((item) => item.id === id);

  if (!entry) {
    return { title: `Experience not found — ${profile.name}` };
  }

  return {
    title: `${entry.role} — ${profile.name}`,
    description:
      entry.achievements?.[0] ?? profile.intro ?? profile.headline,
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = employment.find((item) => item.id === id);

  if (!entry) {
    notFound();
  }

  const hasImpact =
    (entry.impact && entry.impact.length > 0) ||
    (entry.experienceGained && entry.experienceGained.length > 0);

  return (
    <PageTransition>
      <div>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Experience", href: "/#employment" },
            { label: entry.role },
          ]}
        />

        <article className="mt-8 max-w-3xl">
          <div className="flex items-start gap-4">
            <EmployerLogo
              src={entry.logoSrc}
              alt={entry.logoAlt}
              name={entry.employer}
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">
                {formatDateRange(entry.startDate, entry.endDate)}
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                {entry.role}
              </h1>
              <p className="mt-2 text-base font-medium text-foreground">
                {entry.employer}
                {entry.location ? ` — ${entry.location}` : ""}
              </p>
            </div>
          </div>

          {entry.tags && entry.tags.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {entry.tags.slice(0, 3).map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          ) : null}

          {entry.achievements && entry.achievements.length > 0 ? (
            <div className="mt-8">
              <h2
                id="achievements-title"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Responsibilities &amp; Achievements
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-muted-foreground">
                {entry.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </article>

        <SystemFeatures features={entry.features} />

        {hasImpact ? (
          <section aria-labelledby="impact-title" className="mt-10">
            <h2
              id="impact-title"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Impact &amp; Experience Gained
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {entry.impact && entry.impact.length > 0 ? (
                <Card>
                  <h3 className="text-base font-semibold">Impact</h3>
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                    {entry.impact.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              ) : null}

              {entry.experienceGained && entry.experienceGained.length > 0 ? (
                <Card>
                  <h3 className="text-base font-semibold">
                    Experience Gained
                  </h3>
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                    {entry.experienceGained.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              ) : null}
            </div>
          </section>
        ) : null}
      </div>
      </div>
    </PageTransition>
  );
}
