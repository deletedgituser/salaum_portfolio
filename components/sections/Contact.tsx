import { contact } from "@/data/contact";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyButton } from "@/components/ui/CopyButton";

export function Contact() {
  const phoneSpansFull = contact.socials.length === 0;

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Reach me out"
      description="Have a project, role, or idea in mind? I would love to hear from you."
    >
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:col-span-2">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <SocialIcon name="email" className="h-4 w-4" />
              Email
            </span>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="text-base font-medium underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {contact.email}
              </a>
              <CopyButton value={contact.email} />
            </div>
          </div>

          {contact.phone ? (
            <a
              href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
              className={`group rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                phoneSpansFull ? "sm:col-span-2" : ""
              }`}
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <SocialIcon name="phone" className="h-4 w-4" />
                Phone
              </span>
              <span className="mt-2 block text-base font-medium underline-offset-4 group-hover:underline">
                {contact.phone}
              </span>
            </a>
          ) : null}

          {contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <SocialIcon
                  name={social.icon ?? social.label}
                  className="h-4 w-4"
                />
                {social.label}
              </span>
              <span className="mt-2 block text-base font-medium underline-offset-4 group-hover:underline">
                Open profile ↗
              </span>
            </a>
          ))}
        </div>

        {contact.location ? (
          <p className="mt-6 text-sm text-muted-foreground">
            Based in {contact.location}.
          </p>
        ) : null}
      </Reveal>
    </Section>
  );
}
