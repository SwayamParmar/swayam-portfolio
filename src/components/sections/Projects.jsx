import { projects, projectsCta } from '../../data/site';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

export default function Projects() {
  return (
    <Section id="projects">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-label text-content-muted">
          Projects
        </h2>
      </Reveal>

      <ul className="mt-6 space-y-6">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            as="li"
            delay={index * 0.05}
            className="rounded-xl border border-line bg-card p-6 transition-colors duration-200 hover:border-line-strong"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-content-strong">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-content-muted">{project.context}</p>
              </div>

              {(project.links?.demo || project.links?.github) && (
                <div className="flex shrink-0 items-center gap-4 text-sm font-medium">
                  {project.links?.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-content-strong transition-opacity hover:opacity-70"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-content-muted transition-colors hover:text-content-strong"
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              )}
            </div>

            <p className="mt-3 text-[15px] leading-relaxed text-content">{project.summary}</p>

            {project.points?.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-content">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}

            <p className="mt-4 text-sm text-content-muted">
              Stack: {project.technologies.join(', ')}
            </p>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-8">
        <a
          href={projectsCta.href}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-block text-sm font-medium text-content-muted transition-colors hover:text-content-strong"
        >
          {projectsCta.label} ↗
        </a>
      </Reveal>
    </Section>
  );
}
