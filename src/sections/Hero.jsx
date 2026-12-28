import { FaLinkedin } from 'react-icons/fa6';
import { FiArrowRight, FiDownload, FiLayers, FiTerminal } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import SpotlightCard from '../components/SpotlightCard';
import { personalInfo, socialLinks } from '../data/socialLinks';

const githubLink = socialLinks.find((item) => item.id === 'github');
const linkedinLink = socialLinks.find((item) => item.id === 'linkedin');

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      {/* Subtle electric-violet ambient glows matching the diagonal brush strokes */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#9333EA]/14 blur-[130px] animate-ambient" />
      <div className="pointer-events-none absolute bottom-8 right-1/5 h-[22rem] w-[22rem] rounded-full bg-[#C084FC]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial Main Column with staggered entrance */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-stagger-1 inline-flex items-center gap-2.5 rounded-full border border-[#A855F7]/30 bg-[#0E0917]/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#C084FC] animate-pulse" />
              <span className="font-mono text-xs tracking-wide text-[#D8D0E5]">
                {personalInfo.identity}
              </span>
            </div>

            <div className="hero-stagger-2 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
                Software Engineer Portfolio
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-tight text-[#FFFFFF] leading-[1.05]">
                {personalInfo.name}
              </h1>
              <p className="text-xl sm:text-2xl font-display font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#E9D5FF] to-[#A855F7] animate-gradient-text">
                {personalInfo.title}
              </p>
            </div>

            <p className="hero-stagger-3 max-w-xl text-base sm:text-lg text-[#F3E8FF]/90 leading-relaxed">
              &ldquo;{personalInfo.intro}&rdquo;
            </p>

            {/* Primary Shimmer CTAs */}
            <div className="hero-stagger-4 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="btn-shimmer group inline-flex items-center gap-2.5 rounded-lg bg-[#9333EA] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_30px_rgba(147,51,234,0.35)] transition-all duration-200 hover:bg-[#A855F7] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D5FF]"
              >
                <span>View Projects</span>
                <FiArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="Meghith_Sunil_T_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#A855F7]/35 bg-[#0E0917]/80 px-6 py-3 text-sm font-semibold text-[#FFFFFF] backdrop-blur-md transition-all duration-200 hover:border-[#C084FC] hover:text-[#E9D5FF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <FiDownload className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Composition: Electric-Violet Interactive Spotlight Bento Panel */}
          <div className="lg:col-span-5 hero-stagger-4">
            <SpotlightCard className="rounded-2xl p-6 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between border-b border-[#A855F7]/20 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E9D5FF]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]/30" />
                </div>
                <span className="font-mono text-[11px] text-[#D8D0E5]">
                  developer.profile.py
                </span>
              </div>

              <div className="space-y-4 font-mono text-xs sm:text-[13px] leading-relaxed">
                <div className="rounded-xl border border-[#A855F7]/20 bg-[#06040A]/85 p-4 space-y-2">
                  <div className="text-[#D8D0E5]">
                    <span className="text-[#C084FC] font-semibold">class</span>{' '}
                    <span className="text-[#FFFFFF]">Engineer</span>:
                  </div>
                  <div className="pl-4 text-[#FFFFFF]">
                    <span className="text-[#D8D0E5]">focus</span> = [
                    <span className="text-[#E9D5FF]">&quot;Python&quot;</span>,{' '}
                    <span className="text-[#E9D5FF]">&quot;Full Stack&quot;</span>,{' '}
                    <span className="text-[#E9D5FF]">&quot;AI/ML&quot;</span>]
                  </div>
                  <div className="pl-4 text-[#FFFFFF]">
                    <span className="text-[#D8D0E5]">degree</span> ={' '}
                    <span className="text-[#C084FC]">&quot;B.Tech CSE (2026)&quot;</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#A855F7]/20 bg-[#06040A]/70 p-3.5 transition-colors hover:border-[#C084FC]/50">
                    <FiTerminal className="h-4 w-4 text-[#C084FC] mb-2" aria-hidden="true" />
                    <div className="font-sans text-xs font-semibold text-[#FFFFFF]">
                      Backend Systems
                    </div>
                    <div className="mt-1 font-sans text-[11px] text-[#D8D0E5]">
                      FastAPI, Django &amp; REST APIs
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#A855F7]/20 bg-[#06040A]/70 p-3.5 transition-colors hover:border-[#C084FC]/50">
                    <FiLayers className="h-4 w-4 text-[#E9D5FF] mb-2" aria-hidden="true" />
                    <div className="font-sans text-xs font-semibold text-[#FFFFFF]">
                      Full Stack &amp; AI
                    </div>
                    <div className="mt-1 font-sans text-[11px] text-[#D8D0E5]">
                      React UI &amp; Applied ML
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {githubLink && (
                    <a
                      href={githubLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#A855F7]/25 bg-[#06040A]/80 px-4 py-3 text-xs text-[#D8D0E5] transition-colors hover:border-[#C084FC] hover:text-[#FFFFFF]"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <SiGithub className="h-4 w-4 shrink-0 text-[#FFFFFF]" aria-hidden="true" />
                        <span className="truncate">{githubLink.label}</span>
                      </span>
                      <FiArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}

                  {linkedinLink && (
                    <a
                      href={linkedinLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 rounded-xl border border-[#A855F7]/25 bg-[#06040A]/80 px-4 py-3 text-xs text-[#D8D0E5] transition-colors hover:border-[#0A66C2] hover:text-[#FFFFFF]"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <FaLinkedin
                          className="h-4 w-4 shrink-0 text-[#0A66C2] transition-colors group-hover:text-[#3B82F6]"
                          aria-hidden="true"
                        />
                        <span className="truncate">{linkedinLink.label}</span>
                      </span>
                      <FiArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
