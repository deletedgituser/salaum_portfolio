import Image from "next/image";
import { certificates } from "@/data/certificates";
import { formatMonth } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/layout/Section";

export function Certificates() {
  return (
    <Section id="certificates" title="Certificates">
      {certificates.length === 0 ? (
        <Card className="border-dashed">
          <p className="text-sm text-muted-foreground">
            Verified credentials will appear here.
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.id} delay={index * 50} className="h-full">
              <Card padding="none" className="flex h-full flex-col overflow-hidden">
                <div className="flex h-56 w-full items-center justify-center overflow-hidden border-b border-border bg-surface-muted p-3">
                  {certificate.imageSrc ? (
                    <a
                      href={certificate.imageSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View full certificate: ${certificate.title}`}
                      className="block h-full w-full rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <Image
                        src={certificate.imageSrc}
                        alt={certificate.imageAlt ?? certificate.title}
                        width={1200}
                        height={900}
                        className="h-full w-full object-contain"
                      />
                    </a>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="media-fallback h-full w-full rounded-xl"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold">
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
                    <p className="mt-2 text-sm text-muted-foreground">
                      {certificate.skills.slice(0, 3).join(" · ")}
                    </p>
                  ) : null}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}
