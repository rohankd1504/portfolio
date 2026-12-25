import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { AdditionalCertificationsList } from '@/components/AdditionalCertificationsList';
import { FeaturedCredentialCard } from '@/components/FeaturedCredentialCard';
import { SectionHeading } from '@/components/SectionHeading';
import {
  ADDITIONAL_CREDENTIALS,
  FEATURED_CREDENTIALS,
} from '@/data/certifications';
import { EDUCATION } from '@/data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-b border-slate-400/10 bg-[#0D1425]/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Achievements"
          title="Academic background & credentials"
          description="B.Tech Computer Science and Engineering at MIT ADT University, Pune, along with verified specializations and technical certifications."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="surface-card surface-card-hover rounded-2xl p-5 sm:p-7 lg:col-span-12"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#22D3EE]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Education
                </p>
                <h3 className="text-lg font-bold text-[#F8FAFC]">Academic Degree</h3>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              {EDUCATION.map((item) => (
                <div key={item.institution} className="border-l-2 border-[#3B82F6]/45 pl-4">
                  <h4 className="text-lg font-bold text-[#F8FAFC]">{item.degree}</h4>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {item.institution}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    {item.location} ·{' '}
                    <span className={item.isPeriodPlaceholder ? 'text-amber-200' : ''}>
                      {item.period}
                    </span>
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#94A3B8]">
                    {item.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications & Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="surface-card rounded-2xl p-5 sm:p-7 lg:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#22D3EE]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                    Certifications &amp; Credentials
                  </p>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">
                    Featured Specializations &amp; Technical Certifications
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-slate-400/20 bg-[#080D1A]/80 px-3 py-1 text-xs font-medium text-[#94A3B8]">
                {FEATURED_CREDENTIALS.length} featured · {ADDITIONAL_CREDENTIALS.length} additional
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {FEATURED_CREDENTIALS.map((credential, index) => (
                <FeaturedCredentialCard
                  key={credential.id}
                  credential={credential}
                  index={index}
                />
              ))}
            </div>

            <AdditionalCertificationsList credentials={ADDITIONAL_CREDENTIALS} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
