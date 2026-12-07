'use client';

import { ReactNode, useEffect, useState } from 'react';
import { ThemeProvider } from './ThemeProvider';

export function ClientProviders({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-gray-600">Loading Lumora...</p>
        </div>
      </div>
    );
  }

  return <ThemeProvider>{children}</ThemeProvider>;
}
