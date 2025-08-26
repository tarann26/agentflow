'use client';

import { cn } from '@/lib/utils';
import { RefreshCw, Settings, User } from 'lucide-react';

export interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps): JSX.Element {
  return (
    <header
      className={cn(
        'flex h-16 items-center justify-between border-b bg-white px-6',
        className
      )}
    >
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-semibold">AgentFlow</h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-md p-2 hover:bg-gray-100"
          aria-label="Refresh"
        >
          <RefreshCw className="h-5 w-5 text-gray-600" />
        </button>
        <button
          type="button"
          className="rounded-md p-2 hover:bg-gray-100"
          aria-label="Settings"
        >
          <Settings className="h-5 w-5 text-gray-600" />
        </button>
        <button
          type="button"
          data-testid="user-area"
          className="flex items-center gap-2 rounded-md p-2 hover:bg-gray-100"
          aria-label="User menu"
        >
          <User className="h-5 w-5 text-gray-600" />
        </button>
      </div>
    </header>
  );
}
