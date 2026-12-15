import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="Info"
      title="About"
      description="A little about who I am and what I do."
    >
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-4 text-base leading-7 text-foreground lg:col-span-3">
            {profile.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {profile.focusAreas && profile.focusAreas.length > 0 ? (
              <div className="pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold">
                  Focus Areas
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {profile.focusAreas.map((area) => (
                    <li key={area}>
                      <Tag>{area}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="space-y-4 lg:col-span-2">
            {skills.length > 0 ? (
              <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                <h3 className="text-sm font-semibold">Toolkit</h3>
                <div className="mt-4 space-y-4">
                  {skills.map((group) => (
                    <div key={group.id}>
                      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        {group.title}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li key={item}>
                            <Tag>{item}</Tag>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {profile.location || profile.resumeUrl ? (
              <dl className="space-y-4 rounded-2xl border border-border bg-surface p-5 text-sm shadow-sm">
                {profile.location ? (
                  <div>
                    <dt className="font-medium text-muted-foreground">
                      Location
                    </dt>
                    <dd className="mt-1">{profile.location}</dd>
                  </div>
                ) : null}
                {profile.resumeUrl ? (
                  <div>
                    <dt className="font-medium text-muted-foreground">
                      Résumé
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={profile.resumeUrl}
                        className="text-accent underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Download CV
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
          </aside>
        </div>
      </Reveal>
    </Section>
  );
}
