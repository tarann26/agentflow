'use client';

import React from 'react';
import { SessionProvider } from 'next-auth/react';

export interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  return <SessionProvider>{children}</SessionProvider>;
}
