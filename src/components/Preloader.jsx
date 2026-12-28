import { useEffect, useState } from 'react';
import { personalInfo } from '../data/socialLinks';

const TOTAL_DURATION_MS = 1200;
const FADE_OUT_DURATION_MS = 350;
const FADE_START_MS = TOTAL_DURATION_MS - FADE_OUT_DURATION_MS; // 850ms

export default function Preloader() {
  const [fadingOut, setFadingOut] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, FADE_START_MS);

    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, TOTAL_DURATION_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={!fadingOut}
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#06040A] text-[#FFFFFF] px-6 select-none overflow-hidden transition-opacity duration-[350ms] ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      {/* Subtle centered violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#9333EA]/18 blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center text-center gap-6 preloader-left-enter">
        {/* Monogram & Identity */}
        <div className="flex flex-col items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#A855F7]/50 bg-[#0E0917] font-display text-base font-bold tracking-wider text-[#FFFFFF] shadow-[0_0_24px_rgba(168,85,247,0.22)]">
            {personalInfo.initials}
          </span>
          <div className="space-y-1">
            <p className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#FFFFFF]">
              {personalInfo.name}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C084FC]">
              {personalInfo.title}
            </p>
          </div>
        </div>

        {/* Perfectly Centered 1.2s Progress Bar */}
        <div className="w-full max-w-[240px] space-y-2.5">
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#A855F7]/20">
            <div className="preloader-progress-bar h-full rounded-full bg-gradient-to-r from-[#9333EA] via-[#C084FC] to-[#FFFFFF]" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-[#D8D0E5] pl-[0.42em]">
            LOADING...
          </p>
        </div>
      </div>
    </div>
  );
}
