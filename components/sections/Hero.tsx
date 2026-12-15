import Image from "next/image";
import { profile } from "@/data/profile";

export function Hero() {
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
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-20">
        <div className="flex flex-row items-center gap-4 sm:gap-6">
          {profile.avatarSrc ? (
            <Image
              src={profile.avatarSrc}
              alt={profile.avatarAlt ?? profile.name}
              width={256}
              height={256}
              priority
              className="h-24 w-24 shrink-0 rounded-2xl border border-border object-cover sm:h-36 sm:w-36 lg:h-40 lg:w-40"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium leading-snug text-muted-foreground sm:text-sm">
              {profile.headline}
            </p>
            <h1
              id="hero-title"
              className="mt-1 break-words text-2xl font-semibold leading-tight tracking-tight sm:mt-2 sm:text-4xl lg:text-5xl"
            >
              {profile.name}
            </h1>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {profile.intro ?? profile.bio[0] ?? ""}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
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
    </section>
  );
}
