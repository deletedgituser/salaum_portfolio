import type { ReactNode } from "react";

type IconKey =
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "facebook"
  | "youtube"
  | "email"
  | "phone"
  | "website";

const aliases: Record<string, IconKey> = {
  github: "github",
  linkedin: "linkedin",
  x: "x",
  twitter: "x",
  instagram: "instagram",
  ig: "instagram",
  facebook: "facebook",
  fb: "facebook",
  youtube: "youtube",
  yt: "youtube",
  email: "email",
  mail: "email",
  phone: "phone",
  tel: "phone",
  mobile: "phone",
  website: "website",
  globe: "website",
};

const icons: Record<IconKey, ReactNode> = {
  github: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05.8-.23 1.65-.34 2.5-.34.85 0 1.7.11 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M6.94 5.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.4 8.98h3.2V21H3.4V8.98Zm5.1 0h3.07v1.64h.04c.43-.8 1.48-1.64 3.05-1.64 3.26 0 3.86 2.08 3.86 4.79V21h-3.2v-6.35c0-1.51-.03-3.45-2.1-3.45-2.1 0-2.42 1.63-2.42 3.31V21H8.5V8.98Z"
    />
  ),
  x: (
    <path
      fill="currentColor"
      d="M17.53 3h3.02l-6.6 7.54L21.75 21h-6.07l-4.75-6.2L5.5 21H2.47l7.06-8.07L2.25 3h6.22l4.29 5.67L17.53 3Zm-1.06 16.16h1.67L7.6 4.75H5.8l10.67 14.41Z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M13.5 21v-7h2.4l.36-2.8H13.5V9.4c0-.81.23-1.36 1.39-1.36h1.48V5.54c-.26-.03-1.14-.11-2.16-.11-2.14 0-3.61 1.3-3.61 3.7v2.07H8.2V14h2.4v7h2.9Z"
    />
  ),
  youtube: (
    <path
      fill="currentColor"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"
    />
  ),
  email: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </g>
  ),
  phone: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.6 3.5h-.9A2.2 2.2 0 0 0 3.5 5.7c0 8.1 6.7 14.8 14.8 14.8a2.2 2.2 0 0 0 2.2-2.2v-.9a1.6 1.6 0 0 0-1.2-1.6l-2.7-.7a1.6 1.6 0 0 0-1.6.5l-.9 1a12.4 12.4 0 0 1-5.4-5.4l1-.9a1.6 1.6 0 0 0 .5-1.6l-.7-2.7a1.6 1.6 0 0 0-1.6-1.2Z"
    />
  ),
  website: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.4 3.8 5.4 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z" />
    </g>
  ),
};

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

interface SocialIconProps {
  name: string;
  className?: string;
}

export function SocialIcon({ name, className = "" }: SocialIconProps) {
  const key = aliases[normalize(name)] ?? "website";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${className}`}
    >
      {icons[key]}
    </svg>
  );
}
