import * as React from 'react';
import { cn } from '@/src/lib/utils';

interface LoadingSpinnerProps {
  className?: string;
  text?: string;
}

export default function LoadingSpinner({ className, text }: LoadingSpinnerProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-12', className)}>
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
          style={{ borderTopColor: 'var(--nav-active-fg)', borderRightColor: 'var(--nav-active-fg)' }} />
        <div className="absolute inset-1 rounded-full border-2 border-transparent animate-spin"
          style={{ borderBottomColor: 'var(--text-muted)', animationDirection: 'reverse', animationDuration: '0.8s' }} />
      </div>
      {text && <p className="text-xs font-medium animate-pulse" style={{ color: 'var(--text-muted)' }}>{text}</p>}
    </div>
  );
}
