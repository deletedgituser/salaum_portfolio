import Image from "next/image";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";

export function About() {
  return (
    <Section id="about" title="About">
      <Reveal>
        <div className="space-y-6">
          {profile.photos && profile.photos.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {profile.photos.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-muted">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={1120}
                      height={1400}
                      style={photo.position ? { objectPosition: photo.position } : undefined}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {photo.caption ? (
                    <figcaption className="p-2.5 text-xs text-muted-foreground sm:p-3 sm:text-sm">
                      {photo.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          ) : null}

          <div className="space-y-4 text-base leading-7 text-foreground">
            {profile.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {profile.focusAreas && profile.focusAreas.length > 0 ? (
            <p className="text-sm leading-6 text-muted-foreground">
              <span className="font-medium text-foreground">Focus: </span>
              {profile.focusAreas.join(" · ")}
            </p>
          ) : null}

          {skills.length > 0 ? (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">Toolkit</h3>
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                {skills.map((group) => (
                  <div key={group.id}>
                    <dt className="font-medium">{group.title}</dt>
                    <dd className="mt-0.5 text-muted-foreground">
                      {group.items.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {profile.location || profile.resumeUrl ? (
            <dl className="grid gap-2 border-t border-border pt-4 text-sm sm:grid-cols-2">
              {profile.location ? (
                <div>
                  <dt className="inline font-medium">Location: </dt>
                  <dd className="inline text-muted-foreground">
                    {profile.location}
                  </dd>
                </div>
              ) : null}
              {profile.resumeUrl ? (
                <div>
                  <dt className="inline font-medium">Résumé: </dt>
                  <dd className="inline">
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
        </div>
      </Reveal>
    </Section>
  );
}
