import { profile } from "@/data/profile";
import { contact } from "@/data/contact";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>

        {contact.socials.length > 0 ? (
          <ul className="flex items-center gap-2">
            {contact.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <SocialIcon name={social.icon ?? social.label} />
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <p>Built with Next.js &amp; Tailwind CSS.</p>
      </div>
    </footer>
  );
}
