export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <div className="mb-12 md:mb-16 max-w-2xl">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs tracking-widest text-[#C084FC] uppercase">
          {index} / {eyebrow}
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-[#A855F7] to-transparent" />
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#FFFFFF] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#D8D0E5] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
