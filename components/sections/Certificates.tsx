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
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-xl border border-border object-cover"
                      />
                    ) : null}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-base font-semibold">
                          {certificate.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {formatMonth(certificate.issueDate)}
                        </p>
                      </div>

                      <p className="mt-1 text-sm text-foreground">
                        {certificate.issuer}
                      </p>

                      {certificate.credentialId || certificate.credentialUrl ? (
                        <p className="mt-1 text-sm text-muted-foreground">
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
                        <p className="mt-1 text-sm text-muted-foreground">
                          {certificate.skills.join(", ")}
                        </p>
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
