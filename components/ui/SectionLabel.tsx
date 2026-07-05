import { cn } from '@/lib/utils';

interface SectionLabelProps {
  index: string;
  label: string;
  className?: string;
}

export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <div className={cn('flex items-center gap-3 mb-4', className)}>
      <span className="font-mono text-xs tracking-widest text-accent-primary uppercase">
        {'//'} {index} — {label}
      </span>
      <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-accent-primary/40 to-transparent" />
    </div>
  );
}
