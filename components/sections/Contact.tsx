import { contact } from "@/data/contact";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <SectionHeading
          id="contact-title"
          eyebrow="Get in touch"
          title="Reach me out"
          description="Have a project, role, or idea in mind? I would love to hear from you."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${contact.email}`}
              className="group rounded-2xl border border-border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <SocialIcon name="email" className="h-4 w-4" />
                Email
              </span>
            <span className="mt-2 block text-base font-medium underline-offset-4 group-hover:underline">
              {contact.email}
            </span>
          </a>

          {contact.phone ? (
            <a
              href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
              className="group rounded-2xl border border-border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
            className="group rounded-2xl border border-border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
    </section>
  );
}
