import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Github, Globe } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

interface TiltProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function TiltProjectCard({ project, index }: TiltProjectCardProps) {
  const reducedMotion = useReducedMotionPreference();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [showFeatures, setShowFeatures] = useState(false);
  const featuresPanelId = `project-features-${project.id}`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 5.5,
      rotateY: x * 5.5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const statusTone =
    project.status === 'Concept'
      ? 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#67E8F9]'
      : project.status === 'Completed'
        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
        : 'border-amber-400/35 bg-amber-400/10 text-amber-200';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 180ms ease-out',
            }
      }
      className="surface-card surface-card-hover group flex h-full flex-col overflow-hidden rounded-2xl will-change-transform"
    >
      {/* Preview Image */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-400/10 bg-[#080D1A]">
        <img
          src={project.imageSrc}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          width={800}
          height={450}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1425]/70 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          {project.highlight ? (
            <span className="rounded-full border border-[#3B82F6]/45 bg-[#080D1A]/85 px-2.5 py-1 text-[11px] font-semibold text-[#93C5FD] backdrop-blur-sm">
              {project.highlight}
            </span>
          ) : null}
          <span
            className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${statusTone}`}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-[#F8FAFC]">{project.title}</h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#22D3EE]">
              {project.role}
            </p>
          </div>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8]">
          {project.description}
        </p>

        {/* Tech stack */}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-slate-400/15 bg-[#080D1A]/75 px-2.5 py-1 text-xs font-medium text-slate-200"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Optional expandable Key Features */}
        {project.features && project.features.length > 0 ? (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowFeatures((prev) => !prev)}
              aria-expanded={showFeatures}
              aria-controls={featuresPanelId}
              className="flex min-h-10 w-full items-center justify-between rounded-xl border border-slate-400/18 bg-[#080D1A]/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#3B82F6]/45 hover:text-[#F8FAFC]"
            >
              <span>
                {showFeatures ? 'Hide Key Features' : `Key Features (${project.features.length})`}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#94A3B8] transition-transform duration-200 ${
                  showFeatures ? 'rotate-180 text-[#22D3EE]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {showFeatures ? (
                <motion.div
                  id={featuresPanelId}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <ul className="mt-2.5 space-y-2 rounded-xl border border-slate-400/12 bg-[#080D1A]/65 p-3.5 text-xs leading-relaxed text-slate-200">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ) : null}

        {/* Links */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-400/20 bg-[#080D1A] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#3B82F6]/60 hover:text-[#22D3EE]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Repo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-dashed border-slate-400/25 bg-[#080D1A]/50 px-3.5 py-2 text-xs font-medium text-[#94A3B8]"
              title="Replace githubUrl in src/data/portfolio.ts with your verified repository URL"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              {project.status === 'Completed' ? 'Repo not public' : 'Repo link placeholder'}
            </span>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#3B82F6] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-dashed border-[#3B82F6]/30 bg-[#3B82F6]/5 px-3.5 py-2 text-xs font-medium text-slate-300"
              title="Replace liveDemoUrl in src/data/portfolio.ts with your verified deployment URL"
            >
              <Globe className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              {project.status === 'Completed' ? 'Not deployed' : 'Demo link placeholder'}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
