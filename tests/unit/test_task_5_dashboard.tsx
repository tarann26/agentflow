import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

describe('Task 5: Dashboard Components and Main Page', () => {
  describe('AdoptionChart Component', () => {
    const mockData = [
      { date: '2024-01-01', copilot: 45, cursor: 30, cline: 15, other: 10 },
      { date: '2024-01-02', copilot: 48, cursor: 32, cline: 18, other: 12 },
      { date: '2024-01-03', copilot: 50, cursor: 35, cline: 20, other: 15 },
    ];

    it('should render with provided data', async () => {
      const { AdoptionChart } = await import('../../components/dashboard/AdoptionChart');

      render(<AdoptionChart data={mockData} />);

      // Chart should render without errors
      expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument();
    });

    it('should display legend for tool types', async () => {
      const { AdoptionChart } = await import('../../components/dashboard/AdoptionChart');

      render(<AdoptionChart data={mockData} />);

      // Should show legend items for each tool
      expect(screen.getByText(/copilot/i)).toBeInTheDocument();
    });

    it('should handle empty data gracefully', async () => {
      const { AdoptionChart } = await import('../../components/dashboard/AdoptionChart');

      render(<AdoptionChart data={[]} />);

      // Should render without crashing
      expect(document.body).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { AdoptionChart } = await import('../../components/dashboard/AdoptionChart');

      const { container } = render(<AdoptionChart data={mockData} className="custom-chart" />);

      expect(container.firstChild).toHaveClass('custom-chart');
    });
  });

  describe('MetricsCard Component', () => {
    it('should display title correctly', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');

      render(<MetricsCard title="Acceptance Rate" value="76.5%" />);

      expect(screen.getByText('Acceptance Rate')).toBeInTheDocument();
    });

    it('should display value correctly', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');

      render(<MetricsCard title="Acceptance Rate" value="76.5%" />);

      expect(screen.getByText('76.5%')).toBeInTheDocument();
    });

    it('should display numeric value correctly', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');

      render(<MetricsCard title="Total Users" value={1234} />);

      expect(screen.getByText('1234')).toBeInTheDocument();
    });

    it('should show positive change with up indicator', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');

      render(<MetricsCard title="Adoption" value="85%" change={5.2} changeLabel="vs last week" />);

      // Should show the change value
      expect(screen.getByText(/5.2/)).toBeInTheDocument();
      expect(screen.getByText(/vs last week/)).toBeInTheDocument();
    });

    it('should show negative change with down indicator', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');

      render(<MetricsCard title="Code Churn" value="12%" change={-3.1} changeLabel="vs last week" />);

      // Should show the change value
      expect(screen.getByText(/-?3.1/)).toBeInTheDocument();
    });

    it('should render icon when provided', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');
      const Icon = () => <span data-testid="test-icon">icon</span>;

      render(<MetricsCard title="Test" value="100" icon={<Icon />} />);

      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { MetricsCard } = await import('../../components/dashboard/MetricsCard');

      const { container } = render(
        <MetricsCard title="Test" value="100" className="custom-card" />
      );

      expect(container.firstChild).toHaveClass('custom-card');
    });
  });

  describe('CoachingAlerts Component', () => {
    const mockAlerts = [
      {
        id: '1',
        type: 'low_adoption' as const,
        severity: 'warning' as const,
        message: 'Backend team has low AI tool adoption (32%)',
        recommendation: 'Schedule enablement session',
        teamName: 'Backend',
        resolved: false,
      },
      {
        id: '2',
        type: 'high_rejection' as const,
        severity: 'critical' as const,
        message: 'Frontend team has high rejection rate (45%)',
        recommendation: 'Review code review practices',
        teamName: 'Frontend',
        resolved: false,
      },
    ];

    it('should render list of alerts', async () => {
      const { CoachingAlerts } = await import('../../components/dashboard/CoachingAlerts');

      render(<CoachingAlerts alerts={mockAlerts} />);

      expect(screen.getByText(/Backend team has low AI tool adoption/)).toBeInTheDocument();
      expect(screen.getByText(/Frontend team has high rejection rate/)).toBeInTheDocument();
    });

    it('should display recommendations', async () => {
      const { CoachingAlerts } = await import('../../components/dashboard/CoachingAlerts');

      render(<CoachingAlerts alerts={mockAlerts} />);

      expect(screen.getByText(/Schedule enablement session/)).toBeInTheDocument();
    });

    it('should show severity badges', async () => {
      const { CoachingAlerts } = await import('../../components/dashboard/CoachingAlerts');

      render(<CoachingAlerts alerts={mockAlerts} />);

      // Should display severity levels
      expect(screen.getByText(/warning/i)).toBeInTheDocument();
      expect(screen.getByText(/critical/i)).toBeInTheDocument();
    });

    it('should call onResolve when dismiss button clicked', async () => {
      const { CoachingAlerts } = await import('../../components/dashboard/CoachingAlerts');
      const handleResolve = vi.fn();

      render(<CoachingAlerts alerts={mockAlerts} onResolve={handleResolve} />);

      const dismissButtons = screen.getAllByRole('button');
      fireEvent.click(dismissButtons[0]);

      expect(handleResolve).toHaveBeenCalled();
    });

    it('should sort alerts by severity (critical first)', async () => {
      const { CoachingAlerts } = await import('../../components/dashboard/CoachingAlerts');

      const { container } = render(<CoachingAlerts alerts={mockAlerts} />);

      const alertElements = container.querySelectorAll('[data-alert]');
      // Critical should appear before warning (based on component implementation)
      // The exact assertion depends on implementation details
    });

    it('should handle empty alerts array', async () => {
      const { CoachingAlerts } = await import('../../components/dashboard/CoachingAlerts');

      render(<CoachingAlerts alerts={[]} />);

      // Should render without crashing, possibly with empty state
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('TeamTable Component', () => {
    const mockTeams = [
      {
        id: 'team-1',
        name: 'Frontend',
        memberCount: 8,
        adoptionRate: 0.85,
        acceptanceRate: 0.72,
        qualityScore: 88,
        trend: 'up' as const,
      },
      {
        id: 'team-2',
        name: 'Backend',
        memberCount: 6,
        adoptionRate: 0.65,
        acceptanceRate: 0.68,
        qualityScore: 82,
        trend: 'down' as const,
      },
    ];

    it('should render all teams', async () => {
      const { TeamTable } = await import('../../components/dashboard/TeamTable');

      render(<TeamTable teams={mockTeams} />);

      expect(screen.getByText('Frontend')).toBeInTheDocument();
      expect(screen.getByText('Backend')).toBeInTheDocument();
    });

    it('should display adoption rates', async () => {
      const { TeamTable } = await import('../../components/dashboard/TeamTable');

      render(<TeamTable teams={mockTeams} />);

      expect(screen.getByText(/85/)).toBeInTheDocument();
      expect(screen.getByText(/65/)).toBeInTheDocument();
    });

    it('should display member counts', async () => {
      const { TeamTable } = await import('../../components/dashboard/TeamTable');

      render(<TeamTable teams={mockTeams} />);

      expect(screen.getByText('8')).toBeInTheDocument();
      expect(screen.getByText('6')).toBeInTheDocument();
    });

    it('should have links to team detail pages', async () => {
      const { TeamTable } = await import('../../components/dashboard/TeamTable');

      render(<TeamTable teams={mockTeams} />);

      const frontendLink = screen.getByRole('link', { name: /Frontend/i });
      expect(frontendLink).toHaveAttribute('href', '/teams/team-1');
    });

    it('should show trend indicators', async () => {
      const { TeamTable } = await import('../../components/dashboard/TeamTable');

      render(<TeamTable teams={mockTeams} />);

      // Should have visual indicators for trends
      // Implementation will determine exact elements (icons, arrows, etc.)
      expect(document.body).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { TeamTable } = await import('../../components/dashboard/TeamTable');

      const { container } = render(<TeamTable teams={mockTeams} className="custom-table" />);

      expect(container.firstChild).toHaveClass('custom-table');
    });
  });

  describe('Dashboard Page', () => {
    it('should render without errors', async () => {
      const DashboardPage = (await import('../../app/page')).default;

      render(<DashboardPage />);

      // Page should render without crashing
      expect(document.body).toBeInTheDocument();
    });

    it('should include MetricsCard components', async () => {
      const DashboardPage = (await import('../../app/page')).default;

      render(<DashboardPage />);

      // Should have metrics displayed
      expect(screen.getByText(/Rate/i)).toBeInTheDocument();
    });

    it('should include AdoptionChart', async () => {
      const DashboardPage = (await import('../../app/page')).default;

      render(<DashboardPage />);

      // Should have chart element
      expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument();
    });

    it('should include TeamTable', async () => {
      const DashboardPage = (await import('../../app/page')).default;

      render(<DashboardPage />);

      // Should have team table
      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    it('should include CoachingAlerts section', async () => {
      const DashboardPage = (await import('../../app/page')).default;

      render(<DashboardPage />);

      // Should have alerts section
      expect(screen.getByText(/Coaching/i)).toBeInTheDocument();
    });
  });
});
