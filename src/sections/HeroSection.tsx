import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { PROFILE } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

const HeroScene3D = lazy(() => import('@/components/HeroScene3D'));

function StaticHeroVisualFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      role="img"
      aria-label="Abstract geometric blue and cyan orb placeholder"
    >
      <div className="relative h-56 w-56 sm:h-72 sm:w-72">
        <div className="absolute inset-0 rounded-full border border-[#3B82F6]/35 bg-[radial-gradient(circle_at_35%_30%,rgba(59,130,246,0.28),rgba(8,13,26,0.2)_70%)]" />
        <div className="absolute inset-6 rotate-45 rounded-3xl border border-[#22D3EE]/35" />
        <div className="absolute inset-12 -rotate-12 rounded-2xl border border-[#3B82F6]/45 bg-[#0D1425]/60 backdrop-blur-md" />
      </div>
    </div>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotionPreference();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-400/10 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28"
    >
      {/* Subtle architectural background grid */}
      <div className="bg-grid-subtle pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        {/* Left: Editorial copy */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : 'hidden'}
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div variants={itemVariants} className="mb-5 flex flex-wrap items-center gap-2.5 sm:mb-6 sm:gap-3">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#0D1425]/90 px-3 py-1.5 text-[11px] font-medium leading-snug text-[#67E8F9] sm:px-3.5 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#22D3EE]" aria-hidden="true" />
              <span>{PROFILE.availabilityLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          {/* Identity row with real profile photograph */}
          <motion.div variants={itemVariants} className="mb-7 flex items-center gap-4 sm:gap-5">
            <div className="relative shrink-0 rounded-2xl bg-gradient-to-br from-[#3B82F6]/65 via-[#22D3EE]/50 to-[#3B82F6]/30 p-[2px] shadow-[0_0_28px_-6px_rgba(34,211,238,0.42)]">
              <div className="h-20 w-20 overflow-hidden rounded-[14px] bg-[#0D1425] sm:h-24 sm:w-24">
                <img
                  src={PROFILE.photoSrc}
                  alt={PROFILE.photoAlt}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="min-w-0">
              <p className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-[1.75rem]">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-sm text-[#94A3B8]">
                B.Tech CSE · MIT ADT University
              </p>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-[1.4rem] font-bold leading-[1.24] tracking-[-0.025em] text-[#F8FAFC] min-[400px]:text-[1.6rem] sm:text-[2.1rem] lg:text-[2.3rem] xl:text-[2.55rem]"
          >
            {PROFILE.headline.split('\n').map((line, idx, lines) => (
              <span
                key={line}
                className={`block ${
                  idx === lines.length - 1
                    ? 'mt-1.5 bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] bg-clip-text text-transparent'
                    : idx > 0
                      ? 'mt-1 text-slate-100'
                      : ''
                }`}
              >
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            {PROFILE.intro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div variants={itemVariants} className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.65)] transition hover:bg-[#2563EB] sm:w-auto"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-400/25 bg-[#0D1425]/85 px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition hover:border-[#22D3EE]/55 hover:text-[#22D3EE] sm:w-auto"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          {/* Social placeholders */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-400/10 pt-6"
          >
            {PROFILE.socials.map((social) => {
              const Icon = social.label === 'GitHub' ? Github : Linkedin;
              if (social.href && !social.isPlaceholder) {
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-400/20 bg-[#0D1425] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition hover:border-[#3B82F6]/50"
                  >
                    <Icon className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    {social.label}
                  </a>
                );
              }
              return (
                <span
                  key={social.label}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-dashed border-slate-400/25 bg-[#0D1425]/55 px-3.5 py-2 text-xs font-medium text-[#94A3B8]"
                  title={`Add your verified ${social.label} URL in src/data/portfolio.ts`}
                >
                  <Icon className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  {social.label} (placeholder)
                </span>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right: Selective 3D Geometric Visual */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative mx-auto aspect-square w-full max-w-[290px] min-[400px]:max-w-[330px] sm:max-w-[380px] lg:max-w-[420px]">
            {/* Ambient radial glow */}
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22)_0%,rgba(34,211,238,0.08)_45%,transparent_72%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-slate-400/12 bg-[#0D1425]/45 backdrop-blur-sm">
              <ErrorBoundary fallback={<StaticHeroVisualFallback />}>
                <Suspense fallback={<StaticHeroVisualFallback />}>
                  <HeroScene3D reducedMotion={reducedMotion} />
                </Suspense>
              </ErrorBoundary>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
