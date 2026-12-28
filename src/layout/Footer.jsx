import { FaLinkedin } from 'react-icons/fa6';
import { FiArrowUp, FiMail } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { navLinks, personalInfo, socialLinks } from '../data/socialLinks';

const socialMeta = {
  github: { Icon: SiGithub, color: '#FFFFFF' },
  linkedin: { Icon: FaLinkedin, color: '#0A66C2' },
  email: { Icon: FiMail, color: '#EA4335' },
};

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[#A855F7]/20 bg-[#06040A]/92 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A855F7]/45 bg-[#0E0917] font-display text-xs font-bold text-[#FFFFFF]">
                {personalInfo.initials}
              </span>
              <span className="font-display text-base font-semibold text-[#FFFFFF]">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-sm font-medium text-[#C084FC]">{personalInfo.title}</p>
            <p className="text-sm text-[#D8D0E5] max-w-sm leading-relaxed">
              {personalInfo.intro}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#C084FC] mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D8D0E5] transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#C084FC] mb-4">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => {
                const { Icon, color } = socialMeta[item.id] || {
                  Icon: FiMail,
                  color: '#FFFFFF',
                };
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#A855F7]/25 bg-[#0E0917] transition-all duration-200 hover:border-[#C084FC] hover:-translate-y-0.5"
                  >
                    <Icon style={{ color }} className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#A855F7]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#D8D0E5]/80">
            &copy; {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D8D0E5] transition-colors hover:text-[#C084FC]"
          >
            <span>Back to top</span>
            <FiArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
