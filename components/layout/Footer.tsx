import Link from "next/link";
import { profile } from "@/data/profile";
import { contact } from "@/data/contact";
import { SocialIcon } from "@/components/ui/SocialIcon";

const footerLinks = [
  { href: "/#about", label: "About" },
  { href: "/#academics", label: "Academics" },
  { href: "/#certificates", label: "Certificates" },
  { href: "/#projects", label: "Projects" },
  { href: "/#employment", label: "Experience" },
  { href: "/#contact", label: "Contact" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-base font-semibold leading-tight">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {profile.headline}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:flex sm:flex-wrap sm:gap-x-5"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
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

            <Link
              href="/#top"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Back to top <span aria-hidden="true">↑</span>
            </Link>
          </div>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
