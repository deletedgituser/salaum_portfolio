import type { ReactNode } from "react";

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="mt-8 rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
      {children}
    </p>
  );
}
