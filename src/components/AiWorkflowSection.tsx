import { Bot, Check, ShieldCheck, Sparkles, Terminal, Workflow } from 'lucide-react';
import { aiWorkflow } from '../data/profile';

const icons = [Terminal, Bot, ShieldCheck, Workflow];

export function AiWorkflowSection() {
  return (
    <section
      id="ai-workflow"
      className="border-b border-zinc-200/80 bg-zinc-100/50 py-20 dark:border-zinc-800/80 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Native Engineering
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            {aiWorkflow.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {aiWorkflow.intro}
          </p>
        </div>

        {/* 4-Card AI Tooling Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {aiWorkflow.tools.map((tool, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={tool.name}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition-colors hover:border-emerald-500/40 dark:border-zinc-800/90 dark:bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                        {tool.name}
                      </h3>
                    </div>
                    <span className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                      {tool.tag}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {tool.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                  {tool.practices.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* 4-Step Delivery Loop */}
        <div className="mt-8 rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-surface">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Daily AI-Assisted Delivery Loop
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aiWorkflow.loop.map((item) => (
              <div key={item.step} className="relative">
                <div className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  STEP {item.step}
                </div>
                <div className="mt-1 text-sm font-bold text-zinc-950 dark:text-white">
                  {item.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
