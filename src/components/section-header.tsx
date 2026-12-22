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
        className="text-3xl font-bold tracking-tight text-text-primary"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 font-mono text-xs tracking-widest text-text-muted uppercase">
          {subtitle}
        </p>
      )}
    </>
  );
}
