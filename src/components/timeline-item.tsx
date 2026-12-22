import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

interface TimelineItemProps {
  period: string;
  title: string;
  place: string;
  description: string;
  tags?: string[];
  /** Destaca el puesto actual frente al resto */
  current?: boolean;
}

export function TimelineItem({
  period,
  title,
  place,
  description,
  tags,
  current = false,
}: TimelineItemProps) {
  return (
    <li className="animate-reveal grid gap-2 border-t border-border py-8 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-[11rem_1fr] lg:gap-8">
      <div className="flex items-center gap-3 self-start font-mono text-xs text-text-muted lg:flex-col lg:items-start lg:pt-1.5">
        {period}
        {current && <Tag>Puesto actual</Tag>}
      </div>
      <div>
        <h3
          className={cn(
            "font-semibold tracking-tight text-text-primary",
            current ? "text-2xl" : "text-lg"
          )}
        >
          {title}
        </h3>
        <p className="mt-1 font-medium">{place}</p>
        <p
          className={cn(
            "mt-3 max-w-prose leading-relaxed",
            current && "md:text-lg md:leading-relaxed"
          )}
        >
          {description}
        </p>
        {tags && (
          <p className="mt-3 font-mono text-xs leading-relaxed text-text-muted">
            {tags.join(" · ")}
          </p>
        )}
      </div>
    </li>
  );
}
