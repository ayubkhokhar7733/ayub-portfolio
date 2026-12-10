import { Briefcase, ExternalLink } from 'lucide-react';
import { experience } from '../data/profile';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          <Briefcase className="h-3.5 w-3.5" />
          Career Track
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
          Experience & Leadership
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
          A decade of progression from custom WordPress engineering to full-stack architecture, mobile products, and agency operations.
        </p>

        <div className="mt-12 space-y-8">
          {experience.map((item) => (
            <div
              key={`${item.period}-${item.role}`}
              className="grid gap-4 rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-surface md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="inline-block rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {item.period}
                </span>
                <h3 className="mt-3 text-lg font-bold text-zinc-950 dark:text-white">
                  {item.role}
                </h3>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-emerald-500"
                    >
                      {item.company}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span>{item.company}</span>
                  )}
                  <span className="text-zinc-400">•</span>
                  <span>{item.location}</span>
                </div>
              </div>

              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {item.achievements.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
