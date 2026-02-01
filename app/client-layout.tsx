'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from './theme-provider';
import { ThemeToggle } from './theme-toggle';

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <div className="relative">
        <div className="absolute right-4 top-4 sm:right-8 sm:top-8 z-10">
          <ThemeToggle />
        </div>
        {children}
      </div>
    </ThemeProvider>
  );
}
