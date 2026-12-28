import { FaLinkedin } from 'react-icons/fa6';
import { FiArrowUpRight, FiMail, FiPhone } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/SpotlightCard';
import { contactMethods } from '../data/socialLinks';

const contactMeta = {
  github: { Icon: SiGithub, color: '#FFFFFF' },
  linkedin: { Icon: FaLinkedin, color: '#0A66C2' },
  email: { Icon: FiMail, color: '#EA4335' },
  phone: { Icon: FiPhone, color: '#C084FC' },
};

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-28 border-t border-[#A855F7]/15">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="mb-12 md:mb-14 mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="h-px w-8 bg-gradient-to-l from-[#A855F7] to-transparent" />
              <span className="font-mono text-xs tracking-widest text-[#C084FC] uppercase">
                05 / Contact
              </span>
              <span className="h-px w-8 bg-gradient-to-r from-[#A855F7] to-transparent" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#FFFFFF] leading-tight">
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#D8D0E5] leading-relaxed">
              Open to software development opportunities, technical collaboration, and full-stack
              engineering roles.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-5">
          {contactMethods.map((item, idx) => {
            const { Icon, color } = contactMeta[item.id] || {
              Icon: FiMail,
              color: '#FFFFFF',
            };
            return (
              <Reveal key={item.id} delay={idx * 75} className="h-full">
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] rounded-2xl"
                >
                  <SpotlightCard className="h-full rounded-2xl p-6 sm:p-7">
                    <div className="flex h-full items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#A855F7]/25 bg-[#06040A]/90 transition-colors duration-200 group-hover:border-[#C084FC]">
                          <Icon style={{ color }} className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#E9D5FF]">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-sm text-[#D8D0E5] truncate">
                            {item.value}
                          </p>
                        </div>
                      </div>

                      <FiArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#C084FC]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFFFF]"
                        aria-hidden="true"
                      />
                    </div>
                  </SpotlightCard>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
