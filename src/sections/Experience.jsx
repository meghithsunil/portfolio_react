import { FiAward, FiBookOpen } from 'react-icons/fi';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { educationAndTraining } from '../data/socialLinks';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 md:py-28 border-t border-[#A855F7]/15 bg-[#06040A]/55"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Education & Training"
            title="Academic & Technical Foundation"
            subtitle="Formal computer science education and specialized full-stack engineering training."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-[7px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#A855F7] before:via-[#C084FC]/40 before:to-transparent">
          {educationAndTraining.map((item, idx) => {
            const Icon = item.category === 'Education' ? FiBookOpen : FiAward;
            return (
              <Reveal key={item.id} delay={idx * 100}>
                <div className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] sm:-left-[31px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#C084FC] bg-[#06040A]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                  </span>

                  <SpotlightCard className="rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/40 bg-[#A855F7]/15 px-3 py-1 w-fit">
                        <Icon className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                        <span className="font-mono text-xs text-[#E9D5FF] uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#D8D0E5]">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#C084FC]">
                      {item.institution}
                    </p>
                    <p className="mt-4 text-sm sm:text-base text-[#D8D0E5] leading-relaxed max-w-3xl">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
