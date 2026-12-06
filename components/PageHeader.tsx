interface PageHeaderProps {
  title: string;
  description?: string;
  category?: string;
}

export default function PageHeader({
  title,
  description,
  category = "Sunshine Model School",
}: PageHeaderProps) {
  return (
    <section className="relative bg-[#741C32] text-white py-20 lg:py-24 border-b border-[#581324] overflow-hidden">
      {/* Subtle Texture & Grid Lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(#2E5E96_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
        {/* Subtle Institutional Category Overline */}
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#2E5E96]" />
          <span className="text-xs uppercase tracking-[0.24em] font-medium text-[#2E5E96]">
            {category}
          </span>
          <span className="w-6 h-px bg-[#2E5E96]" />
        </div>

        {/* Regal Serif Title */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5 leading-tight">
          {title}
        </h1>

        {/* Editorial Subtitle */}
        {description && (
          <p className="text-base sm:text-lg text-white/80 max-w-3xl mx-auto font-light leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
