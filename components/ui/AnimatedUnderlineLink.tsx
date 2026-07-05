'use client';

import { cn } from '@/lib/utils';

interface AnimatedUnderlineLinkProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function AnimatedUnderlineLink({
  href,
  children,
  isActive = false,
  className,
  onClick,
}: AnimatedUnderlineLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        'relative text-sm font-medium transition-colors duration-200',
        isActive ? 'text-accent-primary' : 'text-text-muted hover:text-text',
        'group',
        className
      )}
    >
      {children}
      <span
        className={cn(
          'absolute -bottom-1 left-0 h-px bg-accent-primary transition-all duration-300 ease-out',
          isActive ? 'w-full' : 'w-0 group-hover:w-full'
        )}
      />
    </a>
  );
}
