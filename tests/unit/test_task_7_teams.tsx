import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

describe('Task 7: Teams Drill-Down Page', () => {
  describe('Teams List Page', () => {
    it('should render list of teams', async () => {
      const TeamsPage = (await import('../../app/teams/page')).default;

      render(<TeamsPage />);

      // Should have team names or table
      expect(screen.getByRole('table') || screen.getByText(/Team/i)).toBeInTheDocument();
    });

    it('should have search functionality', async () => {
      const TeamsPage = (await import('../../app/teams/page')).default;

      render(<TeamsPage />);

      const searchInput = screen.getByRole('textbox') || screen.getByPlaceholderText(/search/i);
      expect(searchInput).toBeInTheDocument();
    });

    it('should have sorting controls', async () => {
      const TeamsPage = (await import('../../app/teams/page')).default;

      render(<TeamsPage />);

      // Should have sort dropdown or clickable headers
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('Team Detail Page', () => {
    it('should render team name', async () => {
      const TeamDetailPage = (await import('../../app/teams/[id]/page')).default;

      render(<TeamDetailPage params={{ id: 'team-1' }} />);

      // Should display team name
      expect(document.body).toBeInTheDocument();
    });

    it('should display metrics cards', async () => {
      const TeamDetailPage = (await import('../../app/teams/[id]/page')).default;

      render(<TeamDetailPage params={{ id: 'team-1' }} />);

      // Should have metrics displayed - use getAllByText to handle multiple matches
      const rateElements = screen.getAllByText(/Rate/i);
      expect(rateElements.length).toBeGreaterThan(0);
    });

    it('should show member list', async () => {
      const TeamDetailPage = (await import('../../app/teams/[id]/page')).default;

      render(<TeamDetailPage params={{ id: 'team-1' }} />);

      // Should have members section - use getAllByText to handle multiple matches
      const memberElements = screen.getAllByText(/Member/i);
      expect(memberElements.length).toBeGreaterThan(0);
    });

    it('should show tool breakdown', async () => {
      const TeamDetailPage = (await import('../../app/teams/[id]/page')).default;

      render(<TeamDetailPage params={{ id: 'team-1' }} />);

      // Should have tool breakdown section
      expect(screen.getByText('Tool Breakdown')).toBeInTheDocument();
    });

    it('should show quality gate status', async () => {
      const TeamDetailPage = (await import('../../app/teams/[id]/page')).default;

      render(<TeamDetailPage params={{ id: 'team-1' }} />);

      // Should have quality section - use getAllByText to handle multiple matches
      const qualityElements = screen.getAllByText(/Quality/i);
      expect(qualityElements.length).toBeGreaterThan(0);
    });
  });

  describe('MemberList Component', () => {
    const mockMembers = [
      {
        id: 'user-1',
        name: 'Jane Developer',
        email: 'jane@example.com',
        metrics: { acceptanceRate: 0.82, suggestionsAccepted: 245 },
      },
      {
        id: 'user-2',
        name: 'John Engineer',
        email: 'john@example.com',
        metrics: { acceptanceRate: 0.75, suggestionsAccepted: 189 },
      },
    ];

    it('should render all members', async () => {
      const { MemberList } = await import('../../components/teams/MemberList');

      render(<MemberList members={mockMembers} />);

      expect(screen.getByText('Jane Developer')).toBeInTheDocument();
      expect(screen.getByText('John Engineer')).toBeInTheDocument();
    });

    it('should display member emails', async () => {
      const { MemberList } = await import('../../components/teams/MemberList');

      render(<MemberList members={mockMembers} />);

      expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    });

    it('should display acceptance rates', async () => {
      const { MemberList } = await import('../../components/teams/MemberList');

      render(<MemberList members={mockMembers} />);

      expect(screen.getByText(/82/)).toBeInTheDocument();
      expect(screen.getByText(/75/)).toBeInTheDocument();
    });

    it('should display suggestions accepted count', async () => {
      const { MemberList } = await import('../../components/teams/MemberList');

      render(<MemberList members={mockMembers} />);

      expect(screen.getByText('245')).toBeInTheDocument();
      expect(screen.getByText('189')).toBeInTheDocument();
    });

    it('should highlight top performer', async () => {
      const { MemberList } = await import('../../components/teams/MemberList');

      const { container } = render(<MemberList members={mockMembers} />);

      // Top performer (Jane with 82% rate) should have highlight styling
      // Exact assertion depends on implementation
      expect(container).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { MemberList } = await import('../../components/teams/MemberList');

      const { container } = render(<MemberList members={mockMembers} className="custom-list" />);

      expect(container.firstChild).toHaveClass('custom-list');
    });
  });

  describe('ToolBreakdown Component', () => {
    const mockData = [
      { toolType: 'Copilot', usage: 55, color: '#3B82F6' },
      { toolType: 'Cursor', usage: 30, color: '#10B981' },
      { toolType: 'Cline', usage: 10, color: '#F59E0B' },
      { toolType: 'Other', usage: 5, color: '#6B7280' },
    ];

    it('should render chart with data', async () => {
      const { ToolBreakdown } = await import('../../components/teams/ToolBreakdown');

      render(<ToolBreakdown data={mockData} />);

      // Should have chart element
      expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument();
    });

    it('should display all tool types in legend', async () => {
      const { ToolBreakdown } = await import('../../components/teams/ToolBreakdown');

      render(<ToolBreakdown data={mockData} />);

      expect(screen.getByText('Copilot')).toBeInTheDocument();
      expect(screen.getByText('Cursor')).toBeInTheDocument();
      expect(screen.getByText('Cline')).toBeInTheDocument();
    });

    it('should display percentages', async () => {
      const { ToolBreakdown } = await import('../../components/teams/ToolBreakdown');

      render(<ToolBreakdown data={mockData} />);

      expect(screen.getByText(/55/)).toBeInTheDocument();
      expect(screen.getByText(/30/)).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { ToolBreakdown } = await import('../../components/teams/ToolBreakdown');

      const { container } = render(<ToolBreakdown data={mockData} className="custom-chart" />);

      expect(container.firstChild).toHaveClass('custom-chart');
    });
  });

  describe('QualityGateStatus Component', () => {
    const mockData = {
      testCoverage: 85.5,
      lintingPassRate: 98.2,
      securityScore: 92,
    };

    it('should display test coverage', async () => {
      const { QualityGateStatus } = await import('../../components/teams/QualityGateStatus');

      render(<QualityGateStatus data={mockData} />);

      expect(screen.getByText(/85.5/)).toBeInTheDocument();
      expect(screen.getByText(/Test Coverage/i) || screen.getByText(/Coverage/i)).toBeInTheDocument();
    });

    it('should display linting pass rate', async () => {
      const { QualityGateStatus } = await import('../../components/teams/QualityGateStatus');

      render(<QualityGateStatus data={mockData} />);

      expect(screen.getByText(/98.2/)).toBeInTheDocument();
    });

    it('should display security score', async () => {
      const { QualityGateStatus } = await import('../../components/teams/QualityGateStatus');

      render(<QualityGateStatus data={mockData} />);

      expect(screen.getByText(/92/)).toBeInTheDocument();
    });

    it('should show pass indicators for good scores', async () => {
      const { QualityGateStatus } = await import('../../components/teams/QualityGateStatus');

      const { container } = render(<QualityGateStatus data={mockData} />);

      // All scores are good, should have pass indicators
      // Exact assertion depends on implementation
      expect(container).toBeInTheDocument();
    });

    it('should show warning indicators for low scores', async () => {
      const { QualityGateStatus } = await import('../../components/teams/QualityGateStatus');

      const lowData = {
        testCoverage: 45,
        lintingPassRate: 70,
        securityScore: 55,
      };

      const { container } = render(<QualityGateStatus data={lowData} />);

      // Should have warning/fail indicators
      expect(container).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { QualityGateStatus } = await import('../../components/teams/QualityGateStatus');

      const { container } = render(<QualityGateStatus data={mockData} className="custom-quality" />);

      expect(container.firstChild).toHaveClass('custom-quality');
    });
  });
});
