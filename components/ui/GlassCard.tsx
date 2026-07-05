import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-2xl border border-white/[0.08] bg-card/60 backdrop-blur-xl p-6',
        'shadow-[0_0_0_1px_rgba(0,0,0,0.03),0_2px_4px_rgba(0,0,0,0.05),0_12px_24px_rgba(0,0,0,0.05)]',
        hover && [
          'transition-all duration-300 ease-out',
          'hover:border-accent-primary/20 hover:shadow-[0_0_30px_rgba(0,242,254,0.06)]',
          'hover:-translate-y-0.5',
        ],
        className
      )}
    >
      {children}
    </div>
  );
}
