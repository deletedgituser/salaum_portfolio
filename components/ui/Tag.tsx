import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  className?: string;
}

export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-accent/40 px-2.5 py-1 text-xs font-medium text-accent ${className}`}
    >
      {children}
    </span>
  );
}
