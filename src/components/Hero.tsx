import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/profile';

export function Hero() {
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopyCommand = () => {
    navigator.clipboard?.writeText('npx mcp-shield');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80">
      <div className="pointer-events-none absolute inset-0 bg-grid-light bg-grid opacity-70 dark:bg-grid-dark dark:opacity-100" />
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
              >
                Explore Selected Work
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-surface dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              >
                <Mail className="h-4 w-4 text-emerald-500" />
                Contact Me
              </a>
            </div>

            {/* Social & location row */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                github.com/Ayubkhokhar
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profile.links.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Globe className="h-4 w-4" />
                webpenter.com
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-500" />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Right column: Profile + Live Terminal Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-xl shadow-zinc-950/5 dark:border-zinc-800 dark:bg-surface dark:shadow-black/40">
              {/* Header bar */}
              <div className="flex items-center justify-between border-b border-zinc-200/80 px-4 py-3 dark:border-zinc-800/80">
                <div className="flex items-center gap-3">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="h-10 w-10 rounded-full border border-zinc-200 object-cover dark:border-zinc-700"
                  />
                  <div>
                    <div className="text-sm font-bold text-zinc-950 dark:text-white">
                      {profile.name}
                    </div>
                    <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {profile.secondaryRole}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  <Terminal className="h-3 w-3 text-emerald-500" />
                  zsh
                </span>
              </div>

              {/* Terminal body */}
              <div className="space-y-3.5 bg-zinc-950 p-5 font-mono text-xs leading-relaxed text-zinc-300">
                {profile.terminalLines.map((line) => (
                  <div key={line.prompt}>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <span className="text-emerald-400">$</span>
                      <span className="text-zinc-100">{line.prompt}</span>
                    </div>
                    <div className="mt-1 pl-4 text-zinc-400">{line.output}</div>
                  </div>
                ))}

                <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/80 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Try my latest open-source CLI
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCommand}
                      className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                    >
                      {copiedCmd ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-emerald-400">
                    <span>&gt;</span>
                    <code className="text-zinc-100">npx mcp-shield</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80 sm:grid-cols-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-200/80 bg-white/80 p-4 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-surface/80"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
