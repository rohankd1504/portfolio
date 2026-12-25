import { motion } from 'framer-motion';
import { Code2, Cpu, Gauge } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { ABOUT_CONTENT } from '@/data/portfolio';

const PRINCIPLE_ICONS = [Code2, Cpu, Gauge] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-slate-400/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About"
              title="Building practical software with AI and engineering"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-8 space-y-5 text-base leading-relaxed text-[#94A3B8] sm:text-lg"
            >
              <p className="font-medium text-[#F8FAFC]">{ABOUT_CONTENT.lead}</p>
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-5 lg:pt-10">
            <div className="space-y-4">
              {ABOUT_CONTENT.principles.map((principle, idx) => {
                const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
                return (
                  <motion.div
                    key={principle.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="surface-card surface-card-hover rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#22D3EE]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#F8FAFC]">
                          {principle.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                          {principle.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
