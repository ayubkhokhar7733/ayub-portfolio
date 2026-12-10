import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Recruiter / Client'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <Mail className="h-3.5 w-3.5" />
              Get In Touch
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Let's build something solid
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Open to full-time remote Senior Full Stack Engineer, Mobile Engineer, and AI Automation Engineer roles worldwide.
            </p>

            {/* Copyable email card */}
            <div className="mt-8 rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800/90 dark:bg-surface">
              <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Direct Email
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="truncate font-mono text-sm font-semibold text-zinc-950 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone & WhatsApp card */}
            <div className="mt-3 rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800/90 dark:bg-surface">
              <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Phone &amp; WhatsApp
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-zinc-950 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                >
                  <Phone className="h-4 w-4 text-emerald-500" />
                  {profile.phoneDisplay}
                </a>
                <a
                  href={profile.links.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-zinc-200/90 bg-white px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-emerald-500/40 dark:border-zinc-800/90 dark:bg-surface dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-emerald-500" />
                  LinkedIn Profile
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-zinc-200/90 bg-white px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-emerald-500/40 dark:border-zinc-800/90 dark:bg-surface dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-emerald-500" />
                  GitHub Repositories
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-surface sm:p-8"
            >
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Share details about a role, project scope, or timeline. I usually reply within 24 hours.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition-colors focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition-colors focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or product you are building..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition-colors focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {submitted && (
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    Your email client opened with the pre-filled message.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
