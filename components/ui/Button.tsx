'use client';

import { cn } from '@/lib/utils';
import { type ButtonHTMLAttributes, useRef, useState } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  external,
  disabled,
  ...props
}: ButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;

    // Ripple effect
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      setRipple({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        id: Date.now(),
      });
      setTimeout(() => setRipple(null), 600);
    }

    // Navigate if href
    if (href) {
      if (external) {
        window.open(href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = href;
      }
    }

    props.onClick?.(e);
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
  };

  const variantClasses = {
    primary: cn(
      'bg-gradient-to-r from-accent-primary to-[#00d4ff] text-[#05070A] font-semibold',
      'shadow-[0_0_20px_rgba(0,242,254,0.15)]',
      'hover:shadow-[0_0_30px_rgba(0,242,254,0.3)] hover:-translate-y-0.5',
      'active:translate-y-0 active:shadow-[0_0_15px_rgba(0,242,254,0.2)]',
      'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none'
    ),
    secondary: cn(
      'bg-white/[0.04] backdrop-blur-sm border border-white/[0.12] text-text font-medium',
      'hover:bg-white/[0.08] hover:border-accent-primary/30',
      'hover:shadow-[0_0_20px_rgba(0,242,254,0.08)] hover:-translate-y-0.5',
      'active:translate-y-0',
      'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:hover:bg-white/[0.04]'
    ),
  };

  return (
    <button
      ref={btnRef}
      className={cn(
        'relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl',
        'font-medium tracking-wide transition-all duration-300 ease-out',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      disabled={disabled}
      onClick={handleClick}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {ripple && (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/20 animate-ripple pointer-events-none"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
          }}
        />
      )}
    </button>
  );
}
