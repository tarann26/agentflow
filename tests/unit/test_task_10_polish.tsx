import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import fs from 'fs';
import path from 'path';

describe('Task 10: Polish and Integration', () => {
  const rootDir = path.resolve(__dirname, '../..');

  describe('prisma/seed.ts', () => {
    it('should exist', () => {
      const seedPath = path.join(rootDir, 'prisma/seed.ts');
      expect(fs.existsSync(seedPath)).toBe(true);
    });

    it('should create teams', () => {
      const seedContent = fs.readFileSync(
        path.join(rootDir, 'prisma/seed.ts'),
        'utf-8'
      );

      expect(seedContent).toContain('team');
      expect(seedContent).toContain('create');
    });

    it('should create metrics', () => {
      const seedContent = fs.readFileSync(
        path.join(rootDir, 'prisma/seed.ts'),
        'utf-8'
      );

      expect(seedContent).toContain('metric');
    });

    it('should have main function', () => {
      const seedContent = fs.readFileSync(
        path.join(rootDir, 'prisma/seed.ts'),
        'utf-8'
      );

      expect(seedContent).toContain('main');
    });
  });

  describe('LoadingSpinner Component', () => {
    it('should render spinner', async () => {
      const { LoadingSpinner } = await import('../../components/shared/LoadingSpinner');

      render(<LoadingSpinner />);

      expect(document.querySelector('[role="status"]') || document.querySelector('svg')).toBeTruthy();
    });

    it('should render small size', async () => {
      const { LoadingSpinner } = await import('../../components/shared/LoadingSpinner');

      const { container } = render(<LoadingSpinner size="sm" />);

      expect(container.firstChild).toBeInTheDocument();
    });

    it('should render large size', async () => {
      const { LoadingSpinner } = await import('../../components/shared/LoadingSpinner');

      const { container } = render(<LoadingSpinner size="lg" />);

      expect(container.firstChild).toBeInTheDocument();
    });

    it('should have accessible status role', async () => {
      const { LoadingSpinner } = await import('../../components/shared/LoadingSpinner');

      render(<LoadingSpinner />);

      expect(
        screen.getByRole('status') ||
          document.querySelector('[aria-busy="true"]') ||
          screen.getByLabelText(/loading/i)
      ).toBeTruthy();
    });

    it('should accept and apply className prop', async () => {
      const { LoadingSpinner } = await import('../../components/shared/LoadingSpinner');

      const { container } = render(<LoadingSpinner className="custom-spinner" />);

      expect(container.firstChild).toHaveClass('custom-spinner');
    });
  });

  describe('ErrorBoundary Component', () => {
    // Helper component that throws
    const ThrowingComponent = () => {
      throw new Error('Test error');
    };

    it('should render children when no error', async () => {
      const { ErrorBoundary } = await import('../../components/shared/ErrorBoundary');

      render(
        <ErrorBoundary>
          <div data-testid="child">Content</div>
        </ErrorBoundary>
      );

      expect(screen.getByTestId('child')).toBeInTheDocument();
    });

    it('should catch errors from children', async () => {
      const { ErrorBoundary } = await import('../../components/shared/ErrorBoundary');

      // Suppress console.error for this test
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      render(
        <ErrorBoundary>
          <ThrowingComponent />
        </ErrorBoundary>
      );

      expect(screen.getByText(/error/i) || screen.getByText(/wrong/i)).toBeInTheDocument();

      consoleSpy.mockRestore();
    });

    it('should display custom fallback when provided', async () => {
      const { ErrorBoundary } = await import('../../components/shared/ErrorBoundary');

      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      render(
        <ErrorBoundary fallback={<div data-testid="fallback">Custom Error</div>}>
          <ThrowingComponent />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('fallback')).toBeInTheDocument();

      consoleSpy.mockRestore();
    });
  });

  describe('EmptyState Component', () => {
    it('should render title', async () => {
      const { EmptyState } = await import('../../components/shared/EmptyState');

      render(<EmptyState title="No data available" />);

      expect(screen.getByText('No data available')).toBeInTheDocument();
    });

    it('should render description', async () => {
      const { EmptyState } = await import('../../components/shared/EmptyState');

      render(
        <EmptyState title="No teams" description="Create your first team to get started" />
      );

      expect(screen.getByText('Create your first team to get started')).toBeInTheDocument();
    });

    it('should render icon when provided', async () => {
      const { EmptyState } = await import('../../components/shared/EmptyState');

      render(
        <EmptyState
          title="Empty"
          icon={<span data-testid="icon">Icon</span>}
        />
      );

      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('should render action button when provided', async () => {
      const { EmptyState } = await import('../../components/shared/EmptyState');
      const handleClick = vi.fn();

      render(
        <EmptyState
          title="No items"
          action={{ label: 'Add Item', onClick: handleClick }}
        />
      );

      expect(screen.getByText('Add Item')).toBeInTheDocument();
    });

    it('should call action onClick', async () => {
      const { EmptyState } = await import('../../components/shared/EmptyState');
      const handleClick = vi.fn();

      render(
        <EmptyState
          title="No items"
          action={{ label: 'Add', onClick: handleClick }}
        />
      );

      fireEvent.click(screen.getByText('Add'));
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe('Loading Page (app/loading.tsx)', () => {
    it('should render loading spinner', async () => {
      const Loading = (await import('../../app/loading')).default;

      render(<Loading />);

      expect(
        document.querySelector('[role="status"]') ||
          document.querySelector('svg') ||
          screen.getByLabelText(/loading/i)
      ).toBeTruthy();
    });
  });

  describe('Error Page (app/error.tsx)', () => {
    it('should render error message', async () => {
      const ErrorPage = (await import('../../app/error')).default;
      const testError = new globalThis.Error('Test error');

      render(<ErrorPage error={testError} reset={vi.fn()} />);

      expect(screen.getByText(/error/i) || screen.getByText(/wrong/i)).toBeInTheDocument();
    });

    it('should have reset button', async () => {
      const ErrorPage = (await import('../../app/error')).default;
      const testError = new globalThis.Error('Test error');

      render(<ErrorPage error={testError} reset={vi.fn()} />);

      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('should call reset when button clicked', async () => {
      const ErrorPage = (await import('../../app/error')).default;
      const testError = new globalThis.Error('Test error');
      const reset = vi.fn();

      render(<ErrorPage error={testError} reset={reset} />);

      fireEvent.click(screen.getByRole('button'));
      expect(reset).toHaveBeenCalled();
    });
  });

  describe('Not Found Page (app/not-found.tsx)', () => {
    it('should render 404 message', async () => {
      const NotFound = (await import('../../app/not-found')).default;

      render(<NotFound />);

      expect(screen.getByText(/404/i) || screen.getByText(/not found/i)).toBeInTheDocument();
    });

    it('should have link to dashboard', async () => {
      const NotFound = (await import('../../app/not-found')).default;

      render(<NotFound />);

      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href', '/');
    });
  });

  describe('package.json Prisma seed configuration', () => {
    it('should have prisma seed script configured', () => {
      const packageJsonPath = path.join(rootDir, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

      expect(packageJson.prisma).toBeDefined();
      expect(packageJson.prisma.seed).toBeDefined();
    });
  });
});
