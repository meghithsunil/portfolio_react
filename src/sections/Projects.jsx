import { FiExternalLink } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import ProjectPreview from '../components/ProjectPreview';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 border-t border-[#A855F7]/15">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Projects"
            title="Selected Engineering Work"
            subtitle="Full-stack web applications, intelligent backend systems, and applied machine learning projects."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => {
            const isHeroProject = idx === 0;
            return (
              <Reveal
                key={project.id}
                delay={idx * 75}
                className={isHeroProject ? 'md:col-span-2' : ''}
              >
                <SpotlightCard className="group h-full rounded-2xl p-6 sm:p-7">
                  <article
                    className={`h-full flex flex-col ${
                      isHeroProject ? 'lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center' : 'gap-6'
                    }`}
                  >
                    {/* Visual Preview */}
                    <div className={isHeroProject ? 'lg:col-span-5 mb-6 lg:mb-0' : ''}>
                      <ProjectPreview
                        type={project.previewType}
                        name={project.name}
                        image={project.previewImage}
                      />
                    </div>

                    {/* Details */}
                    <div
                      className={`flex flex-col flex-1 ${
                        isHeroProject ? 'lg:col-span-7' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="font-mono text-xs text-[#C084FC]">
                          PROJECT {project.index}
                        </span>
                        {project.featured && (
                          <span className="rounded-full border border-[#A855F7]/45 bg-[#A855F7]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E9D5FF]">
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#E9D5FF]">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#C084FC]">
                        {project.tagline}
                      </p>

                      <p className="mt-3 text-sm sm:text-[15px] text-[#D8D0E5] leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <ul
                        aria-label={`${project.name} technologies`}
                        className="mt-5 flex flex-wrap gap-2"
                      >
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[#A855F7]/20 bg-[#06040A]/85 px-2.5 py-1 font-mono text-[11px] text-[#D8D0E5]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {/* Actions */}
                      <div className="mt-6 pt-5 border-t border-[#A855F7]/15 flex flex-wrap items-center gap-3">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-shimmer inline-flex items-center gap-2 rounded-lg border border-[#A855F7]/35 bg-[#06040A]/80 px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-all duration-200 hover:border-[#C084FC] hover:bg-[#9333EA]"
                          >
                            <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View on GitHub</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center rounded-lg border border-[#A855F7]/20 bg-[#06040A]/60 px-3.5 py-2 font-mono text-[11px] text-[#D8D0E5]">
                            Repository link pending
                          </span>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-shimmer inline-flex items-center gap-2 rounded-lg bg-[#9333EA] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#A855F7]"
                          >
                            <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
