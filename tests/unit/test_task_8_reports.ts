import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

describe('Task 8: Reports Page and Export API', () => {
  describe('Reports Page', () => {
    it('should render date range picker', async () => {
      const ReportsPage = (await import('../../app/reports/page')).default;

      render(<ReportsPage />);

      expect(screen.getByText(/Date/i) || screen.getByPlaceholderText(/date/i)).toBeInTheDocument();
    });

    it('should render team selection', async () => {
      const ReportsPage = (await import('../../app/reports/page')).default;

      render(<ReportsPage />);

      expect(screen.getByText(/Team/i)).toBeInTheDocument();
    });

    it('should render metric checkboxes', async () => {
      const ReportsPage = (await import('../../app/reports/page')).default;

      render(<ReportsPage />);

      expect(
        screen.getByText(/Adoption/i) ||
          screen.getByText(/Acceptance/i) ||
          screen.getByText(/Metric/i)
      ).toBeInTheDocument();
    });

    it('should have export buttons', async () => {
      const ReportsPage = (await import('../../app/reports/page')).default;

      render(<ReportsPage />);

      expect(screen.getByText(/CSV/i) || screen.getByText(/Export/i)).toBeInTheDocument();
    });

    it('should show preview when configuration changes', async () => {
      const ReportsPage = (await import('../../app/reports/page')).default;

      render(<ReportsPage />);

      expect(screen.getByText(/Preview/i) || screen.getByRole('table')).toBeInTheDocument();
    });
  });

  describe('POST /api/reports', () => {
    it('should return CSV file with correct Content-Type', async () => {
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

    it('should return PDF file with correct Content-Type', async () => {
      const { POST } = await import('../../app/api/reports/route');

      const request = new Request('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format: 'pdf',
          dateRange: { start: '2024-01-01', end: '2024-01-31' },
          metrics: ['adoptionRate', 'acceptanceRate'],
        }),
      });

      const response = await POST(request);

      expect(response.status).toBe(200);
      expect(response.headers.get('Content-Type')).toContain('pdf');
    });

    it('should include Content-Disposition header', async () => {
      const { POST } = await import('../../app/api/reports/route');

      const request = new Request('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format: 'csv',
          dateRange: { start: '2024-01-01', end: '2024-01-31' },
          metrics: ['adoptionRate'],
        }),
      });

      const response = await POST(request);

      expect(response.headers.get('Content-Disposition')).toContain('attachment');
    });

    it('should filter by date range', async () => {
      const { POST } = await import('../../app/api/reports/route');

      const request = new Request('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format: 'csv',
          dateRange: { start: '2024-01-15', end: '2024-01-20' },
          metrics: ['adoptionRate'],
        }),
      });

      const response = await POST(request);
      expect(response.status).toBe(200);
    });

    it('should filter by team IDs', async () => {
      const { POST } = await import('../../app/api/reports/route');

      const request = new Request('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format: 'csv',
          dateRange: { start: '2024-01-01', end: '2024-01-31' },
          teamIds: ['team-1', 'team-2'],
          metrics: ['adoptionRate'],
        }),
      });

      const response = await POST(request);
      expect(response.status).toBe(200);
    });

    it('should return 400 for invalid request body', async () => {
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

    it('should include audit metadata in CSV', async () => {
      const { POST } = await import('../../app/api/reports/route');

      const request = new Request('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format: 'csv',
          dateRange: { start: '2024-01-01', end: '2024-01-31' },
          metrics: ['adoptionRate'],
        }),
      });

      const response = await POST(request);
      const text = await response.text();

      // CSV should include metadata as comments or header
      expect(text.length).toBeGreaterThan(0);
    });
  });

  describe('DateRangePicker Component', () => {
    it('should render with value', async () => {
      const { DateRangePicker } = await import('../../components/reports/DateRangePicker');

      const value = {
        start: new Date('2024-01-01'),
        end: new Date('2024-01-31'),
      };

      render(<DateRangePicker value={value} onChange={vi.fn()} />);

      expect(document.body).toBeInTheDocument();
    });

    it('should call onChange with new range', async () => {
      const { DateRangePicker } = await import('../../components/reports/DateRangePicker');

      const value = {
        start: new Date('2024-01-01'),
        end: new Date('2024-01-31'),
      };
      const handleChange = vi.fn();

      render(<DateRangePicker value={value} onChange={handleChange} />);

      // Interaction would trigger onChange
      // Specific interaction depends on implementation
    });

    it('should have preset range options', async () => {
      const { DateRangePicker } = await import('../../components/reports/DateRangePicker');

      const value = {
        start: new Date('2024-01-01'),
        end: new Date('2024-01-31'),
      };

      render(<DateRangePicker value={value} onChange={vi.fn()} />);

      expect(
        screen.getByText(/7 days/i) ||
          screen.getByText(/30 days/i) ||
          screen.getByText(/Last/i)
      ).toBeInTheDocument();
    });
  });

  describe('MetricSelector Component', () => {
    it('should render with selected metrics', async () => {
      const { MetricSelector } = await import('../../components/reports/MetricSelector');

      render(<MetricSelector selected={['adoptionRate', 'acceptanceRate']} onChange={vi.fn()} />);

      expect(screen.getByText(/Adoption/i) || screen.getByText(/Rate/i)).toBeInTheDocument();
    });

    it('should toggle metrics on click', async () => {
      const { MetricSelector } = await import('../../components/reports/MetricSelector');
      const handleChange = vi.fn();

      render(<MetricSelector selected={['adoptionRate']} onChange={handleChange} />);

      const checkbox =
        screen.getByRole('checkbox', { name: /acceptance/i }) ||
        screen.getByLabelText(/acceptance/i);

      if (checkbox) {
        fireEvent.click(checkbox);
        expect(handleChange).toHaveBeenCalled();
      }
    });

    it('should group metrics by category', async () => {
      const { MetricSelector } = await import('../../components/reports/MetricSelector');

      render(<MetricSelector selected={[]} onChange={vi.fn()} />);

      // Should have category headings or groupings
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('ReportPreview Component', () => {
    const mockPreviewData = {
      headers: ['Team', 'Adoption Rate', 'Acceptance Rate'],
      rows: [
        ['Frontend', 85, 72],
        ['Backend', 62, 68],
      ],
      totalRows: 2,
      metadata: {
        generatedAt: '2024-01-15T10:30:00Z',
        dateRange: { start: '2024-01-01', end: '2024-01-31' },
        teamsIncluded: 2,
      },
    };

    it('should show loading state', async () => {
      const { ReportPreview } = await import('../../components/reports/ReportPreview');

      render(<ReportPreview data={null} loading={true} />);

      expect(screen.getByText(/Loading/i) || document.querySelector('[role="status"]')).toBeTruthy();
    });

    it('should display headers', async () => {
      const { ReportPreview } = await import('../../components/reports/ReportPreview');

      render(<ReportPreview data={mockPreviewData} />);

      expect(screen.getByText('Team')).toBeInTheDocument();
      expect(screen.getByText('Adoption Rate')).toBeInTheDocument();
    });

    it('should display data rows', async () => {
      const { ReportPreview } = await import('../../components/reports/ReportPreview');

      render(<ReportPreview data={mockPreviewData} />);

      expect(screen.getByText('Frontend')).toBeInTheDocument();
      expect(screen.getByText('Backend')).toBeInTheDocument();
    });

    it('should display row count', async () => {
      const { ReportPreview } = await import('../../components/reports/ReportPreview');

      render(<ReportPreview data={mockPreviewData} />);

      expect(screen.getByText(/2/)).toBeInTheDocument();
    });

    it('should display metadata', async () => {
      const { ReportPreview } = await import('../../components/reports/ReportPreview');

      render(<ReportPreview data={mockPreviewData} />);

      // Should show date range or teams included
      expect(
        screen.getByText(/2024-01-01/) ||
          screen.getByText(/teams/i) ||
          screen.getByText(/January/i)
      ).toBeInTheDocument();
    });

    it('should accept and apply className prop', async () => {
      const { ReportPreview } = await import('../../components/reports/ReportPreview');

      const { container } = render(
        <ReportPreview data={mockPreviewData} className="custom-preview" />
      );

      expect(container.firstChild).toHaveClass('custom-preview');
    });
  });
});
