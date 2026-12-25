import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookMarked, ChevronDown, GraduationCap, Trophy } from 'lucide-react';
import type { AdditionalCredential, AdditionalCredentialType } from '@/data/certifications';

interface AdditionalCertificationsListProps {
  credentials: AdditionalCredential[];
}

const BADGE_MAP: Record<AdditionalCredentialType, string> = {
  'Individual Course': 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]',
  Training: 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#67E8F9]',
  Participation: 'border-slate-400/30 bg-slate-500/10 text-slate-200',
};

function getCredentialIcon(type: AdditionalCredentialType) {
  if (type === 'Training') return BookMarked;
  if (type === 'Participation') return Trophy;
  return GraduationCap;
}

export function AdditionalCertificationsList({
  credentials,
}: AdditionalCertificationsListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = 'all-certifications-panel';

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-slate-400/20 bg-[#080D1A]/80 px-4 py-3 text-left text-sm font-semibold text-[#F8FAFC] transition hover:border-[#3B82F6]/50 hover:bg-[#0D1425]"
      >
        <span>
          {isOpen ? 'Hide Additional Certifications' : 'View All Certifications'}{' '}
          <span className="ml-1.5 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2 py-0.5 text-xs font-semibold text-[#67E8F9]">
            {credentials.length}
          </span>
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#22D3EE] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {credentials.map((cred) => {
                const Icon = getCredentialIcon(cred.type);
                return (
                  <li
                    key={cred.id}
                    className="flex h-full flex-col justify-between gap-3 rounded-xl border border-slate-400/14 bg-[#080D1A]/65 p-4 transition hover:border-[#3B82F6]/38"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-400/16 bg-[#0D1425] text-[#22D3EE]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${BADGE_MAP[cred.type]}`}
                          >
                            {cred.type}
                          </span>
                          {cred.score ? (
                            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                              Score: {cred.score}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-2 text-sm font-semibold leading-snug text-[#F8FAFC]">
                          {cred.title}
                        </p>
                        <p className="mt-1 text-xs text-[#94A3B8]">
                          {cred.issuer}
                          {cred.date ? ` · ${cred.date}` : ''}
                        </p>
                        {cred.note ? (
                          <p className="mt-1 text-[11px] text-slate-400">{cred.note}</p>
                        ) : null}
                      </div>
                    </div>

                    {cred.verificationUrl ? (
                      <div className="pl-12">
                        <a
                          href={cred.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:underline"
                        >
                          Verify Certificate
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
