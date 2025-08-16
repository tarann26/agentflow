import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock fetch for API testing
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('Task 6: API Routes for Metrics and Teams', () => {
  beforeEach(() => {
    mockFetch.mockReset();
  });

  describe('GET /api/metrics', () => {
    it('should return valid MetricsResponse structure', async () => {
      const { GET } = await import('../../app/api/metrics/route');

      const request = new Request('http://localhost:3000/api/metrics');
      const response = await GET(request);

      expect(response.status).toBe(200);

      const data = await response.json();

      // Verify response structure
      expect(data.summary).toBeDefined();
      expect(data.summary.totalAcceptanceRate).toBeDefined();
      expect(typeof data.summary.totalAcceptanceRate).toBe('number');
      expect(data.summary.averageTimeToMerge).toBeDefined();
      expect(data.summary.totalSuggestionsShown).toBeDefined();
      expect(data.summary.totalSuggestionsAccepted).toBeDefined();

      expect(data.trends).toBeDefined();
      expect(Array.isArray(data.trends)).toBe(true);

      expect(data.byTool).toBeDefined();
      expect(Array.isArray(data.byTool)).toBe(true);
    });

    it('should return trends with date and metrics', async () => {
      const { GET } = await import('../../app/api/metrics/route');

      const request = new Request('http://localhost:3000/api/metrics');
      const response = await GET(request);
      const data = await response.json();

      if (data.trends.length > 0) {
        const trend = data.trends[0];
        expect(trend.date).toBeDefined();
        expect(trend.acceptanceRate).toBeDefined();
        expect(typeof trend.acceptanceRate).toBe('number');
      }
    });

    it('should return tool breakdown data', async () => {
      const { GET } = await import('../../app/api/metrics/route');

      const request = new Request('http://localhost:3000/api/metrics');
      const response = await GET(request);
      const data = await response.json();

      if (data.byTool.length > 0) {
        const tool = data.byTool[0];
        expect(tool.toolType).toBeDefined();
        expect(tool.acceptanceRate).toBeDefined();
        expect(tool.suggestionsShown).toBeDefined();
        expect(tool.suggestionsAccepted).toBeDefined();
      }
    });

    it('should filter by teamId when provided', async () => {
      const { GET } = await import('../../app/api/metrics/route');

      const request = new Request('http://localhost:3000/api/metrics?teamId=team-123');
      const response = await GET(request);

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.summary).toBeDefined();
    });

    it('should filter by date range when provided', async () => {
      const { GET } = await import('../../app/api/metrics/route');

      const request = new Request(
        'http://localhost:3000/api/metrics?startDate=2024-01-01&endDate=2024-01-31'
      );
      const response = await GET(request);

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.summary).toBeDefined();
    });

    it('should return correct Content-Type header', async () => {
      const { GET } = await import('../../app/api/metrics/route');

      const request = new Request('http://localhost:3000/api/metrics');
      const response = await GET(request);

      expect(response.headers.get('Content-Type')).toContain('application/json');
    });
  });

  describe('GET /api/teams', () => {
    it('should return valid TeamListResponse structure', async () => {
      const { GET } = await import('../../app/api/teams/route');

      const request = new Request('http://localhost:3000/api/teams');
      const response = await GET(request);

      expect(response.status).toBe(200);

      const data = await response.json();

      expect(data.teams).toBeDefined();
      expect(Array.isArray(data.teams)).toBe(true);
      expect(data.pagination).toBeDefined();
      expect(data.pagination.page).toBeDefined();
      expect(data.pagination.limit).toBeDefined();
      expect(data.pagination.total).toBeDefined();
      expect(data.pagination.totalPages).toBeDefined();
    });

    it('should return teams with required fields', async () => {
      const { GET } = await import('../../app/api/teams/route');

      const request = new Request('http://localhost:3000/api/teams');
      const response = await GET(request);
      const data = await response.json();

      if (data.teams.length > 0) {
        const team = data.teams[0];
        expect(team.id).toBeDefined();
        expect(team.name).toBeDefined();
        expect(team.memberCount).toBeDefined();
        expect(team.metrics).toBeDefined();
        expect(team.metrics.adoptionRate).toBeDefined();
        expect(team.metrics.acceptanceRate).toBeDefined();
        expect(team.trend).toBeDefined();
      }
    });

    it('should respect pagination parameters', async () => {
      const { GET } = await import('../../app/api/teams/route');

      const request = new Request('http://localhost:3000/api/teams?page=2&limit=5');
      const response = await GET(request);
      const data = await response.json();

      expect(data.pagination.page).toBe(2);
      expect(data.pagination.limit).toBe(5);
    });

    it('should sort by specified field', async () => {
      const { GET } = await import('../../app/api/teams/route');

      const request = new Request('http://localhost:3000/api/teams?sortBy=adoptionRate&order=desc');
      const response = await GET(request);

      expect(response.status).toBe(200);
    });

    it('should return correct Content-Type header', async () => {
      const { GET } = await import('../../app/api/teams/route');

      const request = new Request('http://localhost:3000/api/teams');
      const response = await GET(request);

      expect(response.headers.get('Content-Type')).toContain('application/json');
    });
  });

  describe('GET /api/teams/[id]', () => {
    it('should return valid TeamDetailResponse structure', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/team-1');
      const response = await GET(request, { params: { id: 'team-1' } });

      expect(response.status).toBe(200);

      const data = await response.json();

      expect(data.id).toBeDefined();
      expect(data.name).toBeDefined();
      expect(data.members).toBeDefined();
      expect(Array.isArray(data.members)).toBe(true);
      expect(data.metrics).toBeDefined();
      expect(data.qualityGates).toBeDefined();
      expect(data.coachingSignals).toBeDefined();
    });

    it('should return team members with metrics', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/team-1');
      const response = await GET(request, { params: { id: 'team-1' } });
      const data = await response.json();

      if (data.members.length > 0) {
        const member = data.members[0];
        expect(member.id).toBeDefined();
        expect(member.name).toBeDefined();
        expect(member.email).toBeDefined();
        expect(member.metrics).toBeDefined();
      }
    });

    it('should return quality gates data', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/team-1');
      const response = await GET(request, { params: { id: 'team-1' } });
      const data = await response.json();

      expect(data.qualityGates.testCoverage).toBeDefined();
      expect(data.qualityGates.lintingPassRate).toBeDefined();
      expect(data.qualityGates.securityScore).toBeDefined();
    });

    it('should return coaching signals', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/team-1');
      const response = await GET(request, { params: { id: 'team-1' } });
      const data = await response.json();

      expect(Array.isArray(data.coachingSignals)).toBe(true);
    });

    it('should return 404 for non-existent team', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/non-existent-team');
      const response = await GET(request, { params: { id: 'non-existent-team' } });

      expect(response.status).toBe(404);
    });

    it('should return correct Content-Type header', async () => {
      const { GET } = await import('../../app/api/teams/[id]/route');

      const request = new Request('http://localhost:3000/api/teams/team-1');
      const response = await GET(request, { params: { id: 'team-1' } });

      expect(response.headers.get('Content-Type')).toContain('application/json');
    });
  });
});
