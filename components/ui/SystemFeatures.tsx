interface SystemFeaturesProps {
  features?: string[];
  className?: string;
}

export function SystemFeatures({
  features,
  className = "mt-10",
}: SystemFeaturesProps) {
  if (!features || features.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="features-title" className={className}>
      <h2
        id="features-title"
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        System Features
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {features.map((feature) => (
          <li
            key={feature}
            className="rounded-2xl border border-border bg-surface p-4 text-sm leading-6 text-muted-foreground shadow-sm"
          >
            {feature}
          </li>
        ))}
      </ul>
    </section>
  );
}
