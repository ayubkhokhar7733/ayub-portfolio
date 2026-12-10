import { Check, Cpu, Wrench } from 'lucide-react';
import { services, skillGroups } from '../data/profile';

export function SkillsAndServices() {
  return (
    <>
      {/* Technical Skills Matrix */}
      <section id="skills" className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <Cpu className="h-3.5 w-3.5" />
            Technical Stack
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            Tools and technologies I ship with
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            Focused on reliable, maintainable stacks across web frontends, backend APIs, cross-platform mobile apps, and AI workflows.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-surface"
              >
                <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services / Value Prop */}
      <section id="services" className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <Wrench className="h-3.5 w-3.5" />
            What I Bring
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            How I help teams and founders ship
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            Whether joining an engineering team full-time or leading a product build from zero to production, I own both code quality and delivery.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-surface"
              >
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
