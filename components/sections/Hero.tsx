import Image from "next/image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-5xl px-4 pb-10 pt-12 sm:px-6 sm:pb-16 sm:pt-24"
    >
      <div className="flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground sm:text-sm">
            {profile.headline}
          </p>
          <h1
            id="hero-title"
            className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg sm:leading-8">
            {profile.intro ?? profile.bio[0] ?? ""}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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
          </div>
        </div>

        {profile.avatarSrc ? (
          <Image
            src={profile.avatarSrc}
            alt={profile.avatarAlt ?? profile.name}
            width={192}
            height={192}
            priority
            className="h-36 w-36 rounded-2xl border border-border object-cover shadow-sm sm:h-48 sm:w-48"
          />
        ) : null}
      </div>
    </section>
  );
}
