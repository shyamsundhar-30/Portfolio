import { cn } from '@/lib/utils';

interface TechPillProps {
  label: string;
  className?: string;
}

export function TechPill({ label, className }: TechPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium font-mono',
        'bg-accent-primary/[0.08] text-accent-primary border border-accent-primary/20',
        'transition-all duration-300 ease-out',
        'group-hover:translate-y-[-2px] group-hover:bg-accent-primary/[0.15] group-hover:border-accent-primary/30',
        className
      )}
    >
      {label}
    </span>
  );
}
