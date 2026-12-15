import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <SectionHeading
          id="about-title"
          eyebrow="Info"
          title="About"
          description="A little about who I am and what I do."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="space-y-4 text-base leading-7 text-foreground md:col-span-2">
            {profile.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <dl className="space-y-4 rounded-2xl border border-border p-5 text-sm">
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
                    className="underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Download CV
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
