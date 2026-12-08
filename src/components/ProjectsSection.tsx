import { useI18n } from '../i18n';
import { FeaturedProjectCard, ProjectCard } from './ProjectCard';
import { ScrollReveal } from './ScrollReveal';

export function ProjectsSection() {
  const { t } = useI18n();

  return (
    <section
      id="projetos"
      className="relative overflow-clip py-20 text-white md:py-24"
      style={{ background: 'var(--linear-darkblue)' }}
    >
      <div className="pointer-events-none sticky top-0 h-screen -mb-[100vh]" aria-hidden="true">
        <img
          src="/assets/bg-project.svg"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-x-0 -top-20 h-[calc(100vh+160px)] w-full object-cover opacity-100 dark:opacity-60 dark:grayscale"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,31,51,0)_0%,rgba(8,31,51,0.12)_34%,rgba(8,31,51,0.72)_100%)] dark:bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.34)_42%,rgba(0,0,0,0.86)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-display text-xl font-extrabold tracking-[0.02em] text-white">{t.projectsIntro.eyebrow}</p>
          <h2 className="display-m mt-6 text-white">{t.projectsIntro.title}</h2>
          <p className="mx-auto mt-6 max-w-3xl font-display text-2xl font-bold leading-tight tracking-[0.02em] text-white">
            {t.projectsIntro.line1}
            <br />
            {t.projectsIntro.line2}
          </p>
        </div>

        {/* O primeiro projeto da lista é o mais recente e ganha destaque em largura total. */}
        <ScrollReveal className="mt-12 block">
          <FeaturedProjectCard index={0} project={t.projects[0]} />
        </ScrollReveal>

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {t.projects.slice(1).map((project, offset) => (
            <ScrollReveal key={project.title} delay={offset * 110}>
              <ProjectCard index={offset + 1} project={project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
