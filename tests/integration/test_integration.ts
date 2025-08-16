import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';

/**
 * Integration tests for AgentFlow
 *
 * These tests verify that the major workflows work end-to-end.
 * They should be run after all task implementations are complete.
 */
describe('Integration Tests', () => {
  describe('Dashboard Workflow', () => {
    it('should load dashboard with all components', async () => {
      const DashboardPage = (await import('../../app/page')).default;

      render(<DashboardPage />);

      // Wait for async data loading
      await waitFor(() => {
        // Dashboard should have metrics cards
        expect(screen.getByText(/Rate/i)).toBeInTheDocument();
      });

      // Should have chart
      expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument();

      // Should have team table
      expect(screen.getByRole('table')).toBeInTheDocument();

      // Should have coaching alerts section
      expect(screen.getByText(/Coaching/i) || screen.getByText(/Alert/i)).toBeInTheDocument();
    });
  });

  describe('Teams Workflow', () => {
    it('should navigate from teams list to team detail', async () => {
      const TeamsPage = (await import('../../app/teams/page')).default;

      render(<TeamsPage />);

      await waitFor(() => {
        // Should have team links
        const teamLinks = screen.getAllByRole('link');
        expect(teamLinks.length).toBeGreaterThan(0);
      });
    });

    it('should display team detail with all sections', async () => {
      const TeamDetailPage = (await import('../../app/teams/[id]/page')).default;

      render(<TeamDetailPage params={{ id: 'team-1' }} />);

      await waitFor(() => {
        // Should have metrics
        expect(screen.getByText(/Rate/i) || screen.getByText(/Score/i)).toBeInTheDocument();
      });

      // Should have members section
      expect(screen.getByText(/Member/i) || screen.getByRole('table')).toBeInTheDocument();

      // Should have quality gates
      expect(screen.getByText(/Quality/i) || screen.getByText(/Coverage/i)).toBeInTheDocument();
    });
  });

  describe('Reports Workflow', () => {
    it('should load reports page with configuration options', async () => {
      const ReportsPage = (await import('../../app/reports/page')).default;

      render(<ReportsPage />);

      await waitFor(() => {
        // Should have date selection
        expect(screen.getByText(/Date/i)).toBeInTheDocument();
      });

      // Should have metric selection
      expect(screen.getByText(/Metric/i) || screen.getByText(/Adoption/i)).toBeInTheDocument();

      // Should have export buttons
      expect(screen.getByText(/Export/i) || screen.getByText(/CSV/i)).toBeInTheDocument();
    });
  });

  describe('API Integration', () => {
    it('should fetch metrics from API', async () => {
      const { GET } = await import('../../app/api/metrics/route');

      const request = new Request('http://localhost:3000/api/metrics');
      const response = await GET(request);

      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.summary).toBeDefined();
      expect(data.trends).toBeDefined();
      expect(data.byTool).toBeDefined();
    });

    it('should fetch teams from API', async () => {
      const { GET } = await import('../../app/api/teams/route');

      const request = new Request('http://localhost:3000/api/teams');
      const response = await GET(request);

      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.teams).toBeDefined();
      expect(data.pagination).toBeDefined();
    });

    it('should fetch team details from API', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/team-1');
      const response = await GET(request, { params: { id: 'team-1' } });

      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.id).toBeDefined();
      expect(data.name).toBeDefined();
      expect(data.members).toBeDefined();
    });

    it('should generate CSV report from API', async () => {
      const { POST } = await import('../../app/api/reports/route');

      const request = new Request('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format: 'csv',
          dateRange: { start: '2024-01-01', end: '2024-01-31' },
          metrics: ['adoptionRate', 'acceptanceRate'],
        }),
      });

      const response = await POST(request);

      expect(response.status).toBe(200);
      expect(response.headers.get('Content-Type')).toContain('text/csv');
    });
  });

  describe('Layout Integration', () => {
    it('should render complete layout with header and sidebar', async () => {
      const RootLayout = (await import('../../app/layout')).default;
      const DashboardPage = (await import('../../app/page')).default;

      render(
        <RootLayout>
          <DashboardPage />
        </RootLayout>
      );

      // Header should be present
      expect(screen.getByText(/AgentFlow/i)).toBeInTheDocument();

      // Sidebar navigation should be present
      expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
      expect(screen.getByText(/Teams/i)).toBeInTheDocument();
      expect(screen.getByText(/Reports/i)).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    it('should handle API errors gracefully', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/nonexistent');
      const response = await GET(request, { params: { id: 'nonexistent' } });

      expect(response.status).toBe(404);
    });

    it('should handle invalid report requests', async () => {
      const { POST } = await import('../../app/api/reports/route');

      const request = new Request('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format: 'invalid',
        }),
      });

      const response = await POST(request);

      expect(response.status).toBe(400);
    });
  });

  describe('UI Component Integration', () => {
    it('should render MetricsCard with correct styling', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');

      const { container } = render(
        <MetricsCard
          title="Acceptance Rate"
          value="76.5%"
          change={5.2}
          changeLabel="vs last week"
        />
      );

      expect(screen.getByText('Acceptance Rate')).toBeInTheDocument();
      expect(screen.getByText('76.5%')).toBeInTheDocument();
      expect(container.querySelector('[class*="border"]')).toBeInTheDocument();
    });

    it('should render CoachingAlerts with severity styling', async () => {
      const { CoachingAlerts } = await import('../../components/dashboard/CoachingAlerts');

      const alerts = [
        {
          id: '1',
          type: 'low_adoption' as const,
          severity: 'critical' as const,
          message: 'Critical alert message',
          recommendation: 'Take action',
          teamName: 'Team A',
          resolved: false,
        },
      ];

      render(<CoachingAlerts alerts={alerts} />);

      expect(screen.getByText(/Critical alert message/)).toBeInTheDocument();
      expect(screen.getByText(/critical/i)).toBeInTheDocument();
    });
  });

  describe('Responsive Layout', () => {
    it('should render dashboard components in grid layout', async () => {
      const DashboardPage = (await import('../../app/page')).default;

      const { container } = render(<DashboardPage />);

      // Should have grid or flex containers for responsive layout
      const gridElements = container.querySelectorAll('[class*="grid"]');
      const flexElements = container.querySelectorAll('[class*="flex"]');

      expect(gridElements.length + flexElements.length).toBeGreaterThan(0);
    });
  });
});
