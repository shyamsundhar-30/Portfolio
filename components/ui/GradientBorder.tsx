import { cn } from '@/lib/utils';

interface GradientBorderProps {
  children: React.ReactNode;
  className?: string;
  borderWidth?: number;
  animated?: boolean;
}

export function GradientBorder({
  children,
  className,
  borderWidth = 1,
  animated = false,
}: GradientBorderProps) {
  return (
    <div
      className={cn(
        'relative rounded-2xl',
        animated && 'animate-gradient-rotate',
        className
      )}
      style={{
        padding: borderWidth,
        background: `linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary), var(--color-accent-primary))`,
        backgroundSize: animated ? '200% 200%' : '100% 100%',
      }}
    >
      <div className="rounded-[calc(1rem-1px)] bg-card h-full">{children}</div>
    </div>
  );
}
