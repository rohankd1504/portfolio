import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Calendar,
  ChevronDown,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import type { FeaturedCredential } from '@/data/certifications';

interface FeaturedCredentialCardProps {
  credential: FeaturedCredential;
  index: number;
}

const TYPE_STYLE_MAP = {
  Specialization: 'border-[#3B82F6]/40 bg-[#3B82F6]/12 text-[#93C5FD]',
  'Professional Certificate': 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]',
  'NPTEL Online Certification': 'border-indigo-400/40 bg-indigo-500/12 text-indigo-200',
} as const;

export function FeaturedCredentialCard({
  credential,
  index,
}: FeaturedCredentialCardProps) {
  const [expanded, setExpanded] = useState(false);
  const hasExpandableDetails = Boolean(
    credential.courseCount || credential.courses.length > 0 || credential.detailsNote
  );
  const panelId = `credential-details-${credential.id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card surface-card-hover flex h-full flex-col rounded-2xl p-5 sm:p-6"
    >
      {/* Top row: Icon + credential type badge */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#22D3EE]">
          {credential.grade ? (
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          ) : (
            <BadgeCheck className="h-5 w-5" aria-hidden="true" />
          )}
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${TYPE_STYLE_MAP[credential.type]}`}
        >
          {credential.grade ? `${credential.type} · ${credential.grade}` : credential.type}
        </span>
      </div>

      {/* Title & Issuer */}
      <div className="mt-4">
        <h4 className="font-display text-lg font-bold leading-snug text-[#F8FAFC]">
          {credential.title}
        </h4>
        <p className="mt-1.5 text-sm font-medium text-[#93C5FD]">
          {credential.issuer}
          {credential.institution ? ` · ${credential.institution}` : ''}
        </p>
        <p className="mt-0.5 text-xs text-[#94A3B8]">Platform: {credential.platform}</p>
      </div>

      {/* Metadata pills */}
      <dl className="mt-4 space-y-2 border-t border-slate-400/12 pt-4 text-xs text-[#94A3B8]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="inline-flex items-center gap-1.5 text-[#94A3B8]">
            <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            {credential.dateLabel}
          </dt>
          <dd className="font-medium text-slate-200">{credential.dateValue}</dd>
        </div>

        {credential.courseCount ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-[#94A3B8]">
              <Layers className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              Courses
            </dt>
            <dd className="font-medium text-slate-200">{credential.courseCount} courses</dd>
          </div>
        ) : null}

        {credential.duration ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <dt className="text-[#94A3B8]">Duration</dt>
            <dd className="font-medium text-slate-200">{credential.duration}</dd>
          </div>
        ) : null}

        {credential.score ? (
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="rounded-lg border border-slate-400/12 bg-[#080D1A]/75 p-2 text-center">
              <dt className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Score</dt>
              <dd className="mt-0.5 font-display text-sm font-bold text-[#22D3EE]">
                {credential.score}
              </dd>
            </div>
            {credential.assignmentScore ? (
              <div className="rounded-lg border border-slate-400/12 bg-[#080D1A]/75 p-2 text-center">
                <dt className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Assign.</dt>
                <dd className="mt-0.5 font-display text-sm font-bold text-[#F8FAFC]">
                  {credential.assignmentScore}
                </dd>
              </div>
            ) : null}
            {credential.examScore ? (
              <div className="rounded-lg border border-slate-400/12 bg-[#080D1A]/75 p-2 text-center">
                <dt className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Exam</dt>
                <dd className="mt-0.5 font-display text-sm font-bold text-[#F8FAFC]">
                  {credential.examScore}
                </dd>
              </div>
            ) : null}
          </div>
        ) : null}

        {credential.rollNumber ? (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <dt className="text-[#94A3B8]">Roll No.</dt>
            <dd className="break-all font-mono text-[11px] font-medium text-slate-200">
              {credential.rollNumber}
            </dd>
          </div>
        ) : null}
      </dl>

      {/* Expandable course details for specializations / professional certificate */}
      {hasExpandableDetails ? (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={panelId}
            className="flex min-h-10 w-full items-center justify-between rounded-xl border border-slate-400/18 bg-[#080D1A]/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#3B82F6]/45 hover:text-[#F8FAFC]"
          >
            <span className="inline-flex items-center gap-2">
              <Award className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              Course Details ({credential.courseCount ?? credential.courses.length})
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#94A3B8] transition-transform duration-200 ${
                expanded ? 'rotate-180 text-[#22D3EE]' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                id={panelId}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <div className="mt-2.5 rounded-xl border border-slate-400/12 bg-[#080D1A]/65 p-3.5 text-xs leading-relaxed text-[#94A3B8]">
                  {credential.courses.length > 0 ? (
                    <ul className="space-y-1.5">
                      {credential.courses.map((course) => (
                        <li key={course} className="flex items-start gap-2 text-slate-200">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                            aria-hidden="true"
                          />
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>{credential.detailsNote}</p>
                  )}
                  {credential.credentialId ? (
                    <p className="mt-2.5 border-t border-slate-400/10 pt-2 font-mono text-[11px] text-slate-300">
                      ID: {credential.credentialId}
                    </p>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}

      {/* Verification action — only rendered when a verified URL exists */}
      <div className="mt-auto pt-5">
        {credential.verificationUrl ? (
          <a
            href={credential.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#3B82F6]/40 bg-[#3B82F6]/12 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#22D3EE]/60 hover:bg-[#3B82F6]/22 hover:text-[#67E8F9]"
          >
            {credential.verificationLabel ?? 'Verify Credential'}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <div className="flex min-h-11 items-center justify-center rounded-xl border border-dashed border-slate-400/22 bg-[#080D1A]/45 px-3 py-2 text-center text-[11px] font-medium text-[#94A3B8]">
            Verified roll number recorded (no public URL provided)
          </div>
        )}
      </div>
    </motion.article>
  );
}
