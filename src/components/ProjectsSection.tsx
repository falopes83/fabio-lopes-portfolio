import { useI18n } from '../i18n';
import { getLocalizedHref } from '../languageRouting';
import { Button } from './Button';
import { FeaturedProjectCard, ProjectCard } from './ProjectCard';
import { ScrollReveal } from './ScrollReveal';

// Quantos cases aparecem na home abaixo do destaque. Os demais ficam na página /projetos.
const HOME_EXTRA_PROJECTS = 3;

type ProjectsSectionProps = {
  // 'home': destaque + 3 cases e botão para a listagem. 'all': página com todos os projetos.
  variant?: 'home' | 'all';
};

export function ProjectsSection({ variant = 'home' }: ProjectsSectionProps) {
  const { language, t } = useI18n();
  const isListPage = variant === 'all';
  // O primeiro projeto da lista é sempre o mais recente e ganha o destaque em largura total.
  const [featured, ...others] = t.projects;
  const visibleOthers = isListPage ? others : others.slice(0, HOME_EXTRA_PROJECTS);
  const hasMore = !isListPage && others.length > HOME_EXTRA_PROJECTS;

  return (
    <section
      id="projetos"
      className={`relative overflow-clip text-white ${isListPage ? 'min-h-screen pb-24 pt-16 md:pb-28 md:pt-20' : 'py-20 md:py-24'}`}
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
        {isListPage ? (
          <div className="max-w-3xl">
            <p className="font-display text-xl font-extrabold tracking-[0.02em] text-white">{t.projectsIntro.eyebrow}</p>
            <h1 className="display-m mt-6 text-white">{t.projectsIntro.listTitle}</h1>
            <p className="mt-6 font-sans text-lg leading-8 text-white/78">{t.projectsIntro.listText}</p>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-display text-xl font-extrabold tracking-[0.02em] text-white">{t.projectsIntro.eyebrow}</p>
            <h2 className="display-m mt-6 text-white">{t.projectsIntro.title}</h2>
            <p className="mx-auto mt-6 max-w-3xl font-display text-2xl font-bold leading-tight tracking-[0.02em] text-white">
              {t.projectsIntro.line1}
              <br />
              {t.projectsIntro.line2}
            </p>
          </div>
        )}

        <ScrollReveal className="mt-12 block">
          <FeaturedProjectCard index={0} project={featured} />
        </ScrollReveal>

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {visibleOthers.map((project, offset) => (
            <ScrollReveal key={project.title} delay={(offset % 3) * 110}>
              <ProjectCard index={offset + 1} project={project} />
            </ScrollReveal>
          ))}
        </div>

        {hasMore && (
          <div className="mt-16 flex justify-center">
            <Button href={getLocalizedHref(language, '/projetos')} variant="outlinePrimary" className="min-h-12 border-white px-5 py-3 text-sm text-white hover:border-[var(--tradewind-claro)] hover:text-[var(--tradewind-claro)]">
              {t.projectsIntro.seeOthers}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
