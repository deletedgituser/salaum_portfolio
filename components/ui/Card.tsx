import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "default" | "none";
}

export function Card({
  children,
  className = "",
  padding = "default",
}: CardProps) {
  const paddingClass = padding === "none" ? "" : "p-5 sm:p-6";

  return (
    <div
      className={`rounded-2xl border border-border bg-surface shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md focus-within:border-accent/40 focus-within:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${paddingClass} ${className}`}
    >
      {children}
    </div>
  );
}
