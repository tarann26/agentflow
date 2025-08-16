import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';

// Note: Components will be imported dynamically in tests
// This allows tests to fail properly when components don't exist

describe('Task 3: Layout Components', () => {
  describe('Header Component', () => {
    it('should render application title "AgentFlow"', async () => {
      const { Header } = await import('../../components/layout/Header');

      render(<Header />);

      expect(screen.getByText(/AgentFlow/i)).toBeInTheDocument();
    });

    it('should display user placeholder or avatar area', async () => {
      const { Header } = await import('../../components/layout/Header');

      render(<Header />);

      // Should have some user-related element
      const userArea = screen.getByRole('button') || screen.getByTestId('user-area');
      expect(userArea).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { Header } = await import('../../components/layout/Header');

      const { container } = render(<Header className="custom-class" />);

      expect(container.firstChild).toHaveClass('custom-class');
    });
  });

  describe('Sidebar Component', () => {
    it('should render Dashboard navigation item', async () => {
      const { Sidebar } = await import('../../components/layout/Sidebar');

      render(<Sidebar />);

      expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
    });

    it('should render Teams navigation item', async () => {
      const { Sidebar } = await import('../../components/layout/Sidebar');

      render(<Sidebar />);

      expect(screen.getByText(/Teams/i)).toBeInTheDocument();
    });

    it('should render Reports navigation item', async () => {
      const { Sidebar } = await import('../../components/layout/Sidebar');

      render(<Sidebar />);

      expect(screen.getByText(/Reports/i)).toBeInTheDocument();
    });

    it('should have correct href for Dashboard link', async () => {
      const { Sidebar } = await import('../../components/layout/Sidebar');

      render(<Sidebar />);

      const dashboardLink = screen.getByRole('link', { name: /Dashboard/i });
      expect(dashboardLink).toHaveAttribute('href', '/');
    });

    it('should have correct href for Teams link', async () => {
      const { Sidebar } = await import('../../components/layout/Sidebar');

      render(<Sidebar />);

      const teamsLink = screen.getByRole('link', { name: /Teams/i });
      expect(teamsLink).toHaveAttribute('href', '/teams');
    });

    it('should have correct href for Reports link', async () => {
      const { Sidebar } = await import('../../components/layout/Sidebar');

      render(<Sidebar />);

      const reportsLink = screen.getByRole('link', { name: /Reports/i });
      expect(reportsLink).toHaveAttribute('href', '/reports');
    });

    it('should accept and apply className prop', async () => {
      const { Sidebar } = await import('../../components/layout/Sidebar');

      const { container } = render(<Sidebar className="custom-sidebar" />);

      expect(container.firstChild).toHaveClass('custom-sidebar');
    });
  });

  describe('Root Layout', () => {
    it('should render children content', async () => {
      // Since layout.tsx is a special Next.js file, we test its exported default function
      const RootLayout = (await import('../../app/layout')).default;

      render(
        <RootLayout>
          <div data-testid="child-content">Test Content</div>
        </RootLayout>
      );

      expect(screen.getByTestId('child-content')).toBeInTheDocument();
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('should include Header component', async () => {
      const RootLayout = (await import('../../app/layout')).default;

      render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      );

      expect(screen.getByText(/AgentFlow/i)).toBeInTheDocument();
    });

    it('should include Sidebar component', async () => {
      const RootLayout = (await import('../../app/layout')).default;

      render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      );

      expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
      expect(screen.getByText(/Teams/i)).toBeInTheDocument();
    });

    it('should have proper flex layout structure', async () => {
      const RootLayout = (await import('../../app/layout')).default;

      const { container } = render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      );

      // Check for flex layout classes
      const flexContainer = container.querySelector('.flex');
      expect(flexContainer).toBeInTheDocument();
    });

    it('should export metadata with correct title', async () => {
      const { metadata } = await import('../../app/layout');

      expect(metadata).toBeDefined();
      expect(metadata.title).toContain('AgentFlow');
    });
  });
});
