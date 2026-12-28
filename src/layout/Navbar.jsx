import { useEffect, useState } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { navLinks, personalInfo } from '../data/socialLinks';

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06040A]/88 backdrop-blur-xl border-b border-[#A855F7]/20 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        {/* Brand Monogram & Name */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#A855F7]/50 bg-[#0E0917]/90 font-display text-sm font-bold tracking-wider text-[#FFFFFF] transition-colors group-hover:border-[#C084FC] group-hover:bg-[#A855F7] group-hover:text-[#FFFFFF]">
            {personalInfo.initials}
          </span>
          <span className="hidden sm:inline-block font-display text-sm font-semibold tracking-wide text-[#FFFFFF]">
            {personalInfo.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 rounded-full border border-[#A855F7]/20 bg-[#0E0917]/80 px-2 py-1.5 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#A855F7]/25 text-[#E9D5FF]'
                      : 'text-[#D8D0E5] hover:text-[#FFFFFF]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Resume CTA */}
        <div className="hidden md:flex items-center">
          <a
            href={personalInfo.resumeUrl}
            download="Meghith_Sunil_T_Resume.pdf"
            className="btn-shimmer inline-flex items-center gap-2 rounded-lg border border-[#A855F7]/50 bg-[#A855F7]/15 px-4 py-2 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-all duration-200 hover:border-[#C084FC] hover:bg-[#9333EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <FiDownload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A855F7]/30 bg-[#0E0917]/85 text-[#FFFFFF] transition-colors hover:border-[#C084FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-b border-[#A855F7]/20 bg-[#06040A]/95 backdrop-blur-xl px-6 pb-6 pt-2"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#A855F7]/25 text-[#E9D5FF]'
                        : 'text-[#D8D0E5] hover:bg-[#0E0917] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#A855F7]/20">
            <a
              href={personalInfo.resumeUrl}
              download="Meghith_Sunil_T_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-lg bg-[#9333EA] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#A855F7]"
            >
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
