import { useCertifications } from '../hooks/use-landing';
import { SectionTitle } from './section-title';

/**
 * Lead proof section — real, third-party certifications members hold. Headline
 * numbers + a per-provider breakdown. Counts are PLACEHOLDERS until real data.
 */
export function CertificationsSection() {
  const { data: groups = [] } = useCertifications();

  return (
    <section className="bg-gray-100 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Certifications"
          title="Industry certifications, not internal badges"
          subtitle="Our members earn credentials the whole industry recognizes — across cloud, Kubernetes, security, and QA."
          className="mb-14"
        />

        {/* Headline proof numbers */}
        <div className="mb-4 flex flex-wrap items-start justify-center gap-x-16 gap-y-8 text-center">
          <div>
            <div className="font-heading text-5xl font-bold tabular-nums text-foreground">
              40+
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              Certifications earned
            </div>
          </div>
          <div>
            <div className="font-heading text-5xl font-bold tabular-nums text-foreground">
              3
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              CNCF Kubestronauts
            </div>
          </div>
        </div>
        <p className="mb-14 text-center text-sm text-muted-foreground">
          A Kubestronaut holds all five CNCF Kubernetes certifications — a rare
          feat.
        </p>

        {/* Per-provider breakdown */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.id} className="rounded-xl border bg-card p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {group.provider}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.certs.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {cert.name}
                    </span>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold tabular-nums text-foreground">
                      {cert.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
