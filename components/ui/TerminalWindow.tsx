import { cn } from '@/lib/utils';
import { BlinkingCursor } from './BlinkingCursor';

interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function TerminalWindow({ title = 'terminal', children, className }: TerminalWindowProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-white/[0.08] bg-[#0c1222]/80 backdrop-blur-xl overflow-hidden',
        'shadow-[0_0_30px_rgba(0,0,0,0.3)]',
        className
      )}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="ml-2 font-mono text-xs text-text-muted/60">{title}</span>
      </div>

      {/* Content */}
      <div className="p-4 font-mono text-sm leading-relaxed text-text-muted">
        {children}
        <div className="mt-2 flex items-center gap-1">
          <span className="text-accent-primary">❯</span>
          <BlinkingCursor />
        </div>
      </div>
    </div>
  );
}
