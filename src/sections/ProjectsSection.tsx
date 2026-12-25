import { SectionHeading } from '@/components/SectionHeading';
import { TiltProjectCard } from '@/components/TiltProjectCard';
import { PROJECTS } from '@/data/portfolio';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-slate-400/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected full-stack & AI/ML work"
          description="Real projects spanning full-stack web engineering, LLM-powered workflows, and supervised machine learning."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <TiltProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
