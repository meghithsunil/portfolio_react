import { FiCode, FiCompass, FiCpu } from 'react-icons/fi';
import profilePhoto from '../assets/profile-photo.jpg';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { personalInfo } from '../data/socialLinks';

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 border-t border-[#A855F7]/15">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About"
            title="Engineering practical software with clarity and purpose."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Editorial Biography & Pillars */}
          <Reveal className="lg:col-span-7 space-y-6" delay={80}>
            <p className="text-base sm:text-lg text-[#FFFFFF]/90 leading-relaxed">
              {personalInfo.about}
            </p>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <SpotlightCard className="rounded-xl p-5 space-y-2.5">
                <div className="flex items-center gap-2.5 text-[#C084FC]">
                  <FiCode className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-[#FFFFFF]">
                    Problem-Solving Approach
                  </h3>
                </div>
                <p className="text-sm text-[#D8D0E5] leading-relaxed">
                  {personalInfo.approach}
                </p>
              </SpotlightCard>

              <SpotlightCard className="rounded-xl p-5 space-y-2.5">
                <div className="flex items-center gap-2.5 text-[#E9D5FF]">
                  <FiCompass className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-[#FFFFFF]">
                    Professional Direction
                  </h3>
                </div>
                <p className="text-sm text-[#D8D0E5] leading-relaxed">
                  {personalInfo.careerGoal}
                </p>
              </SpotlightCard>
            </div>

            <SpotlightCard className="rounded-xl p-5">
              <div className="flex items-start gap-3.5">
                <FiCpu className="h-5 w-5 text-[#C084FC] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFFFFF]">
                    Core Development Interests
                  </h3>
                  <p className="mt-1 text-sm text-[#D8D0E5] leading-relaxed">
                    Python development, backend engineering, full-stack web applications, and
                    AI-integrated technologies.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Professional Photograph Frame */}
          <Reveal className="lg:col-span-5" delay={160}>
            <SpotlightCard className="relative rounded-2xl p-4 sm:p-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#A855F7]/25 bg-[#06040A]">
                <img
                  src={profilePhoto}
                  alt={personalInfo.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06040A]/85 via-[#06040A]/35 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-semibold text-[#FFFFFF]">
                    {personalInfo.name}
                  </p>
                  <span className="inline-block rounded-full border border-[#A855F7]/40 bg-[#06040A]/80 px-3 py-1 font-mono text-[11px] text-[#E9D5FF] backdrop-blur-md">
                    B.Tech CSE &bull; 2026
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
