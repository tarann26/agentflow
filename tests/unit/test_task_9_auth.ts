import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import fs from 'fs';
import path from 'path';

describe('Task 9: Authentication with NextAuth', () => {
  const rootDir = path.resolve(__dirname, '../..');

  describe('lib/auth.ts', () => {
    it('should export authOptions', async () => {
      const authModule = await import('../../lib/auth');

      expect(authModule.authOptions).toBeDefined();
    });

    it('should configure at least one provider', async () => {
      const { authOptions } = await import('../../lib/auth');

      expect(authOptions.providers).toBeDefined();
      expect(Array.isArray(authOptions.providers)).toBe(true);
      expect(authOptions.providers.length).toBeGreaterThan(0);
    });

    it('should have session callback', async () => {
      const { authOptions } = await import('../../lib/auth');

      expect(authOptions.callbacks).toBeDefined();
    });

    it('should configure custom sign-in page', async () => {
      const { authOptions } = await import('../../lib/auth');

      if (authOptions.pages) {
        expect(authOptions.pages.signIn).toBeDefined();
      }
    });
  });

  describe('middleware.ts', () => {
    it('should exist', () => {
      const middlewarePath = path.join(rootDir, 'middleware.ts');
      expect(fs.existsSync(middlewarePath)).toBe(true);
    });

    it('should export config with matcher', async () => {
      const middlewareContent = fs.readFileSync(
        path.join(rootDir, 'middleware.ts'),
        'utf-8'
      );

      expect(middlewareContent).toContain('config');
      expect(middlewareContent).toContain('matcher');
    });

    it('should allow access to auth routes', async () => {
      const middlewareContent = fs.readFileSync(
        path.join(rootDir, 'middleware.ts'),
        'utf-8'
      );

      // Should exclude /api/auth from protection
      expect(middlewareContent).toContain('api/auth');
    });
  });

  describe('SignIn Page', () => {
    it('should render sign-in form', async () => {
      const SignInPage = (await import('../../app/auth/signin/page')).default;

      render(<SignInPage />);

      expect(screen.getByText(/Sign in/i) || screen.getByRole('button')).toBeInTheDocument();
    });

    it('should have provider buttons', async () => {
      const SignInPage = (await import('../../app/auth/signin/page')).default;

      render(<SignInPage />);

      // Should have at least one button for signing in
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('should display AgentFlow branding', async () => {
      const SignInPage = (await import('../../app/auth/signin/page')).default;

      render(<SignInPage />);

      expect(screen.getByText(/AgentFlow/i)).toBeInTheDocument();
    });
  });

  describe('UserNav Component', () => {
    it('should display user name when authenticated', async () => {
      const { UserNav } = await import('../../components/auth/UserNav');

      render(<UserNav />);

      expect(screen.getByText(/Test User/i) || screen.getByRole('button')).toBeInTheDocument();
    });

    it('should have sign-out option', async () => {
      const { UserNav } = await import('../../components/auth/UserNav');

      render(<UserNav />);

      // Click to open menu
      const trigger = screen.getByRole('button');
      fireEvent.click(trigger);

      expect(screen.getByText(/Sign out/i) || screen.getByText(/Logout/i)).toBeInTheDocument();
    });

    it('should call signOut when sign-out clicked', async () => {
      const { signOut } = await import('next-auth/react');
      const { UserNav } = await import('../../components/auth/UserNav');

      render(<UserNav />);

      const trigger = screen.getByRole('button');
      fireEvent.click(trigger);

      const signOutButton = screen.getByText(/Sign out/i) || screen.getByText(/Logout/i);
      fireEvent.click(signOutButton);

      expect(signOut).toHaveBeenCalled();
    });

    it('should accept and apply className prop', async () => {
      const { UserNav } = await import('../../components/auth/UserNav');

      const { container } = render(<UserNav className="custom-nav" />);

      expect(container.firstChild).toHaveClass('custom-nav');
    });
  });

  describe('AuthProvider Component', () => {
    it('should render children', async () => {
      const { AuthProvider } = await import('../../components/auth/AuthProvider');

      render(
        <AuthProvider>
          <div data-testid="child">Child content</div>
        </AuthProvider>
      );

      expect(screen.getByTestId('child')).toBeInTheDocument();
    });

    it('should wrap with SessionProvider', async () => {
      const { AuthProvider } = await import('../../components/auth/AuthProvider');
      const authProviderContent = fs.readFileSync(
        path.join(rootDir, 'components/auth/AuthProvider.tsx'),
        'utf-8'
      );

      expect(authProviderContent).toContain('SessionProvider');
    });
  });

  describe('API Route Authentication', () => {
    it('should have auth route handler', () => {
      const authRoutePath = path.join(rootDir, 'app/api/auth/[...nextauth]/route.ts');
      expect(fs.existsSync(authRoutePath)).toBe(true);
    });

    it('should export GET and POST handlers', async () => {
      const authRouteContent = fs.readFileSync(
        path.join(rootDir, 'app/api/auth/[...nextauth]/route.ts'),
        'utf-8'
      );

      expect(authRouteContent).toContain('GET');
      expect(authRouteContent).toContain('POST');
    });
  });
});
