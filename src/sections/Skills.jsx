import { FaCss3Alt } from 'react-icons/fa6';
import { FiBarChart2, FiCpu, FiDatabase, FiLayout, FiServer } from 'react-icons/fi';
import {
  SiDjango,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPython,
  SiReact,
} from 'react-icons/si';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { skillCategories } from '../data/skills';

const skillMeta = {
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: FaCss3Alt, color: '#1572B6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  react: { Icon: SiReact, color: '#61DAFB' },
  python: { Icon: SiPython, color: '#3776AB' },
  django: { Icon: SiDjango, color: '#44B78B' },
  fastapi: { Icon: SiFastapi, color: '#009688' },
  api: { Icon: FiServer, color: '#38BDF8' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: '#FFFFFF' },
  numpy: { Icon: SiNumpy, color: '#4DABCF' },
  pandas: { Icon: SiPandas, color: '#E70488' },
  matplotlib: { Icon: FiBarChart2, color: '#38BDF8' },
  aiml: { Icon: FiCpu, color: '#C084FC' },
};

const categoryIcons = {
  frontend: FiLayout,
  backend: FiServer,
  tools: FiDatabase,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 border-t border-[#A855F7]/15 bg-[#06040A]/55"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Skills"
            title="Technical Stack & Capabilities"
            subtitle="Core languages, frameworks, and engineering tools I use to design and build full-stack and AI-enabled software."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const CategoryIcon = categoryIcons[category.id] || FiDatabase;
            return (
              <Reveal key={category.id} delay={idx * 90}>
                <SpotlightCard className="h-full rounded-2xl p-6 sm:p-7">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between border-b border-[#A855F7]/20 pb-4 mb-6">
                      <div>
                        <span className="font-mono text-xs text-[#C084FC]">
                          {category.index}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
                          {category.title}
                        </h3>
                      </div>
                      <CategoryIcon className="h-5 w-5 text-[#E9D5FF]" aria-hidden="true" />
                    </div>

                    <p className="text-sm text-[#D8D0E5] mb-6 leading-relaxed">
                      {category.subtitle}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                      {category.items.map((skill) => {
                        const { Icon, color } = skillMeta[skill.iconKey] || {
                          Icon: FiCpu,
                          color: '#C084FC',
                        };
                        return (
                          <li
                            key={skill.name}
                            className="group flex items-center gap-3 rounded-xl border border-[#A855F7]/18 bg-[#06040A]/80 px-4 py-3 transition-all duration-200 hover:border-[#C084FC]/60 hover:translate-x-1"
                          >
                            <Icon
                              style={{ color }}
                              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                              aria-hidden="true"
                            />
                            <span className="text-sm font-medium text-[#FFFFFF]">
                              {skill.name}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
