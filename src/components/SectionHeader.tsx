interface SectionHeaderProps {
  chapterBadge: string;
  badgeIcon: string;
  metaLabel: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({
  chapterBadge,
  badgeIcon,
  metaLabel,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="bg-light-surface-container rounded-xl p-5 lg:p-6 flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          role="status"
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-yellow text-on-soft-yellow"
        >
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
            {badgeIcon}
          </span>
          <span className="font-label text-label-md">{chapterBadge}</span>
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant">{metaLabel}</span>
      </div>

      <h1
        id="page-title"
        className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
      >
        {title}
      </h1>

      <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
        {subtitle}
      </p>
    </section>
  );
}
