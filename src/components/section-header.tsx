
type SectionHeaderProps = {
  subtitle: string;
  titleStart: string;
  titleEnd?: string;
  description: string;
  className?: string;
};

export function SectionHeader({
  subtitle,
  titleStart,
  titleEnd,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-sm bg-[var(--electric-blue)] animate-pulse" />
        <span className="text-[var(--electric-blue)] font-mono text-xs uppercase tracking-widest">
          {subtitle}
        </span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
        {titleStart} {titleEnd && <span className="text-[var(--text-secondary)]">{titleEnd}</span>}
      </h2>
      <p className="text-[var(--text-secondary)] max-w-lg">
        {description}
      </p>
    </div>
  );
}
