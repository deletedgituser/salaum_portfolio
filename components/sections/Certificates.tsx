import Image from "next/image";
import { certificates } from "@/data/certificates";
import { formatMonth } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";

export function Certificates() {
  return (
    <Section
      id="certificates"
      eyebrow="Credentials"
      title="Certificates"
      description="Certifications and credentials I have earned."
    >
      {certificates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface/60 p-8">
          <p className="text-sm font-medium text-foreground">
            Certificates will appear here
          </p>
          <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">
            Verified credentials and certifications will be added as they are
            earned.
          </p>
        </div>
      ) : (
        <ol className="space-y-4">
          {certificates.map((certificate, index) => (
            <li key={certificate.id}>
              <Reveal delay={index * 60}>
                <Card>
                  <div className="flex gap-4">
                    {certificate.imageSrc ? (
                      <Image
                        src={certificate.imageSrc}
                        alt={certificate.imageAlt ?? certificate.title}
                        width={56}
                        height={56}
                        className="h-14 w-14 shrink-0 rounded-xl border border-border object-cover"
                      />
                    ) : null}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-lg font-semibold">
                          {certificate.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {formatMonth(certificate.issueDate)}
                        </p>
                      </div>

                      <p className="mt-1 text-sm font-medium text-foreground">
                        {certificate.issuer}
                      </p>

                      {certificate.credentialId || certificate.credentialUrl ? (
                        <p className="mt-2 text-sm text-muted-foreground">
                          {certificate.credentialId ? (
                            <span>ID: {certificate.credentialId}</span>
                          ) : null}
                          {certificate.credentialId &&
                          certificate.credentialUrl ? (
                            <span aria-hidden="true"> · </span>
                          ) : null}
                          {certificate.credentialUrl ? (
                            <a
                              href={certificate.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                              Verify credential ↗
                            </a>
                          ) : null}
                        </p>
                      ) : null}

                      {certificate.skills && certificate.skills.length > 0 ? (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {certificate.skills.map((skill) => (
                            <li key={skill}>
                              <Tag>{skill}</Tag>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}
