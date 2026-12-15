"use client";

import Image from "next/image";
import { useState } from "react";
import { getInitials } from "@/lib/format";

interface EmployerLogoProps {
  src?: string;
  alt?: string;
  name: string;
  className?: string;
}

export function EmployerLogo({ src, alt, name, className = "" }: EmployerLogoProps) {
  const [errored, setErrored] = useState(false);

  return (
    <span
      className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface text-accent ${className}`}
    >
      {src && !errored ? (
        <Image
          src={src}
          alt={alt ?? `${name} logo`}
          width={44}
          height={44}
          className="h-full w-full object-cover"
          onError={() => setErrored(true)}
        />
      ) : (
        <>
          <span aria-hidden="true" className="font-semibold uppercase">
            {getInitials(name)}
          </span>
          <span className="sr-only">{name} logo</span>
        </>
      )}
    </span>
  );
}
