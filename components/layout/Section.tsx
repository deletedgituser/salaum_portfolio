import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  contentClassName = "",
}: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-24 border-t border-border ${className}`}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-24">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">
              {eyebrow}
            </p>
            <h2
              id={headingId}
              className="mt-2 text-balance font-serif text-3xl leading-tight tracking-tight sm:text-4xl"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        <div className={`md:col-span-8 ${contentClassName}`}>{children}</div>
      </div>
    </section>
  );
}
