import { contact } from "@/data/contact";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyButton } from "@/components/ui/CopyButton";

export function Contact() {
  return (
    <Section id="contact" title="Reach me out">
      <Reveal>
        <div className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 block text-base font-medium underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {contact.email}
              </a>
            </div>
            <CopyButton value={contact.email} />
          </div>

          {contact.phone ? (
            <div className="border-t border-border pt-5">
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <a
                href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                className="mt-1 block text-base font-medium underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {contact.phone}
              </a>
            </div>
          ) : null}

          {contact.socials.length > 0 ? (
            <div className="border-t border-border pt-5">
              <p className="text-sm font-medium text-muted-foreground">
                Profiles
              </p>
              <ul className="mt-2 flex flex-wrap gap-4">
                {contact.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 transition-opacity hover:opacity-70 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <SocialIcon
                        name={social.icon ?? social.label}
                        className="h-4 w-4"
                      />
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {contact.location ? (
            <p className="border-t border-border pt-5 text-sm text-muted-foreground">
              Based in {contact.location}.
            </p>
          ) : null}
        </div>
      </Reveal>
    </Section>
  );
}
