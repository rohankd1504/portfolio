import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { PROFILE } from '@/data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted browser contexts.
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Contact"
                title="Let’s build something meaningful together"
                description="I’m open to software engineering internships, graduate roles, and applied AI/ML collaborations. Feel free to reach out through email, GitHub, or LinkedIn."
              />
            </div>

            <div className="space-y-3 lg:col-span-5">
              {/* Email card */}
              <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#3B82F6]/30 bg-[#080D1A]/85 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#22D3EE]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#94A3B8]">
                      Email {PROFILE.isEmailPlaceholder ? '(placeholder)' : ''}
                    </p>
                    <p className="break-all text-sm font-semibold text-[#F8FAFC] sm:truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#0D1425] px-3.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#22D3EE]/50 hover:text-[#22D3EE] sm:min-h-10 sm:w-auto"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Social cards */}
              {PROFILE.socials.map((social) => {
                const Icon = social.label === 'GitHub' ? Github : Linkedin;
                if (social.href && !social.isPlaceholder) {
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-2xl border border-slate-400/18 bg-[#080D1A]/85 p-4 transition hover:border-[#3B82F6]/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D1425] text-[#22D3EE]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#94A3B8]">{social.label}</p>
                        <p className="break-all text-sm font-semibold text-[#F8FAFC] sm:truncate">
                          {social.handle}
                        </p>
                      </div>
                    </a>
                  );
                }
                return (
                  <div
                    key={social.label}
                    className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-400/25 bg-[#080D1A]/50 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D1425] text-[#3B82F6]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#94A3B8]">
                        {social.label} (placeholder)
                      </p>
                      <p className="truncate text-sm font-medium text-slate-300">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
