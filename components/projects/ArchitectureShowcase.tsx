import { Card } from "@/components/ui/Card";
import type { ProjectArchitecture } from "@/lib/types";

const BLOCKS = [
  { key: "idea", label: "Implementation Idea" },
  { key: "architecture", label: "Architecture" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
] as const;

interface ArchitectureShowcaseProps {
  architecture?: ProjectArchitecture;
}

export function ArchitectureShowcase({
  architecture,
}: ArchitectureShowcaseProps) {
  if (!architecture) {
    return null;
  }

  const blocks = BLOCKS.map((block) => ({
    ...block,
    items: architecture[block.key] ?? [],
  })).filter((block) => block.items.length > 0);

  if (blocks.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="architecture-title" className="mt-10">
      <h2
        id="architecture-title"
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Architecture &amp; Implementation
      </h2>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {blocks.map((block) => (
          <Card key={block.key}>
            <h3 className="text-base font-semibold">{block.label}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
