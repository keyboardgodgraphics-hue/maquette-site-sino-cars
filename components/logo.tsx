'use client';

import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'white';
}

export function Logo({ className, size = 'md', variant = 'default' }: LogoProps) {
  const sizes = {
    sm: 'h-18',
    md: 'h-20',
    lg: 'h-24',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  const colors = {
    default: {
      primary: 'text-primary',
      secondary: 'text-foreground',
    },
    white: {
      primary: 'text-white',
      secondary: 'text-white/90',
    },
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('relative', sizes[size])}>
        <img src="/logo.png" alt="SINO CARS" className="h-full w-auto" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-bold tracking-tight',
            textSizes[size],
            colors[variant].primary
          )}
        >
          
        </span>
        <span
          className={cn(
            'font-semibold tracking-widest',
            size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-lg',
            colors[variant].secondary
          )}
        >
          
        </span>
      </div>
    </div>
  );
}
