import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/portfolio';

const CATEGORY_ICON_MAP = {
  programming: Code,
  frontend: Layout,
  backend: Server,
  'ai-ml': BrainCircuit,
  databases: Database,
  tools: Wrench,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-b border-slate-400/10 bg-[#0D1425]/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies I work with"
          description="Grouped by engineering layer—focused on core fundamentals, modern full-stack development, and applied AI/ML."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon =
              CATEGORY_ICON_MAP[category.id as keyof typeof CATEGORY_ICON_MAP] ?? Code;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="surface-card surface-card-hover flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#22D3EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">{category.title}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {category.description}
                </p>

                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label={`${category.title} skills`}
                >
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-slate-400/15 bg-[#080D1A]/80 px-3 py-1.5 text-xs font-medium text-slate-100 transition hover:border-[#22D3EE]/45 hover:text-[#67E8F9]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
