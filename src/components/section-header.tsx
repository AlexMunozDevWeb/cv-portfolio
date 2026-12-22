interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ id, title, subtitle }: SectionHeaderProps) {
  return (
    <>
      <h2
        id={id}
        className="text-3xl font-semibold tracking-tight text-balance text-text-primary md:text-4xl"
      >
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-base text-text-muted">{subtitle}</p>}
    </>
  );
}
