import Image from "next/image";
import { profile } from "@/data/profile";
import { employment } from "@/data/employment";
import { Tag } from "@/components/ui/Tag";

export function Hero() {
  const currentRole = employment[0];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hero-backdrop pointer-events-none absolute inset-0 z-0"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-24">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold sm:text-sm">
              {profile.headline}
            </p>
            <h1
              id="hero-title"
              className="mt-4 text-balance font-serif text-4xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            >
              {profile.name}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg sm:leading-8">
              {profile.intro ?? profile.bio[0] ?? ""}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Reach me out
              </a>
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  className="inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium text-accent underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Download CV
                </a>
              ) : null}
            </div>
            {profile.focusAreas && profile.focusAreas.length > 0 ? (
              <ul
                className="mt-7 flex flex-wrap gap-2"
                aria-label="Focus areas"
              >
                {profile.focusAreas.map((area) => (
                  <li key={area}>
                    <Tag>{area}</Tag>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="md:col-span-5">
            <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-4">
                {profile.avatarSrc ? (
                  <Image
                    src={profile.avatarSrc}
                    alt={profile.avatarAlt ?? profile.name}
                    width={96}
                    height={96}
                    priority
                    className="h-20 w-20 shrink-0 rounded-2xl border border-border object-cover sm:h-24 sm:w-24"
                  />
                ) : null}
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">
                    Profile
                  </p>
                  <p className="mt-1 font-serif text-2xl leading-tight">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {profile.headline}
                  </p>
                </div>
              </div>

              {profile.location || currentRole ? (
                <dl className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
                  {profile.location ? (
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted-foreground">Based in</dt>
                      <dd className="text-right font-medium">
                        {profile.location}
                      </dd>
                    </div>
                  ) : null}
                  {currentRole ? (
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted-foreground">Current role</dt>
                      <dd className="text-right font-medium">
                        {currentRole.role}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
