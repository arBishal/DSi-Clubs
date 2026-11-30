import { ArrowUpRight, Star } from 'lucide-react';

import { useRepos } from '../hooks/use-landing';

/**
 * Proof section — the open source the clubs ship (this platform included).
 * Two-column: title on the left, repo cards on the right. Repo data is
 * PLACEHOLDER until wired to real repos.
 */
export function OpenSourceSection() {
  const { data: repos = [] } = useRepos();

  return (
    <section className="bg-gray-50 py-24 lg:py-32">
      <div className="px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Left: title block */}
          <div className="lg:col-span-1">
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              <span className="size-2 rounded-[2px] bg-primary" />
              Open source
            </p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Built in the open
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              The platform you're using was built and is maintained by our clubs
              — and it's not the only thing we ship.
            </p>
          </div>

          {/* Right: repo cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col rounded-xl border bg-card p-6 transition-colors hover:border-foreground/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {repo.description}
                </p>
                <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{repo.language}</span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Star className="size-3.5" />
                    {repo.stars}
                  </span>
                  <span>by {repo.club}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
