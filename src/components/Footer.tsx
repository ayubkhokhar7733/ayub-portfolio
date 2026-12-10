import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-200">
            {profile.name}
          </span>
          <span>•</span>
          <span>{profile.role}</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            Email
          </a>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
