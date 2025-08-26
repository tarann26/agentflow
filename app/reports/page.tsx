'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DateRangePicker, type DateRange } from '@/components/reports/DateRangePicker';
import { MetricSelector, type MetricType } from '@/components/reports/MetricSelector';
import { ReportPreview, type PreviewData } from '@/components/reports/ReportPreview';

interface Team {
  id: string;
  name: string;
}

const mockTeams: Team[] = [
  { id: 'team-1', name: 'Frontend' },
  { id: 'team-2', name: 'Backend' },
  { id: 'team-3', name: 'DevOps' },
  { id: 'team-4', name: 'Mobile' },
];

function getMetricLabel(metric: string): string {
  const labels: Record<string, string> = {
    adoptionRate: 'Adoption Rate',
    acceptanceRate: 'Acceptance Rate',
    timeToMerge: 'Time to Merge',
    codeChurn: 'Code Churn',
    testCoverage: 'Test Coverage',
    lintingPassRate: 'Linting Pass Rate',
    securityScore: 'Security Score',
  };
  return labels[metric] || metric;
}

export default function ReportsPage(): JSX.Element {
  const [dateRange, setDateRange] = React.useState<DateRange>({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date(),
  });
  const [selectedTeams, setSelectedTeams] = React.useState<string[]>([]);
  const [selectedMetrics, setSelectedMetrics] = React.useState<MetricType[]>([
    'adoptionRate',
    'acceptanceRate',
  ]);
  const [previewData, setPreviewData] = React.useState<PreviewData | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [exporting, setExporting] = React.useState(false);

  // Generate preview data when configuration changes
  React.useEffect(() => {
    if (selectedMetrics.length > 0) {
      const teams = selectedTeams.length > 0 ? selectedTeams : mockTeams.map((t) => t.id);
      const filteredTeams = mockTeams.filter((t) => teams.includes(t.id));

      const mockMetricValues: Record<string, Record<MetricType, number>> = {
        'team-1': {
          adoptionRate: 85,
          acceptanceRate: 72,
          timeToMerge: 4.5,
          codeChurn: 12,
          testCoverage: 78,
          lintingPassRate: 95,
          securityScore: 88,
        },
        'team-2': {
          adoptionRate: 62,
          acceptanceRate: 68,
          timeToMerge: 6.2,
          codeChurn: 18,
          testCoverage: 82,
          lintingPassRate: 91,
          securityScore: 92,
        },
        'team-3': {
          adoptionRate: 45,
          acceptanceRate: 55,
          timeToMerge: 3.1,
          codeChurn: 8,
          testCoverage: 65,
          lintingPassRate: 88,
          securityScore: 95,
        },
        'team-4': {
          adoptionRate: 78,
          acceptanceRate: 81,
          timeToMerge: 5.8,
          codeChurn: 15,
          testCoverage: 71,
          lintingPassRate: 93,
          securityScore: 85,
        },
      };

      setPreviewData({
        headers: ['Team', ...selectedMetrics.map(getMetricLabel)],
        rows: filteredTeams.map((team) => [
          team.name,
          ...selectedMetrics.map((metric) => mockMetricValues[team.id]?.[metric] ?? 0),
        ]),
        totalRows: filteredTeams.length,
        metadata: {
          generatedAt: new Date().toISOString(),
          dateRange: {
            start: dateRange.start.toISOString().split('T')[0],
            end: dateRange.end.toISOString().split('T')[0],
          },
          teamsIncluded: filteredTeams.length,
        },
      });
    } else {
      setPreviewData(null);
    }
  }, [dateRange, selectedTeams, selectedMetrics]);

  const handleExport = async (format: 'csv' | 'pdf') => {
    setExporting(true);
    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format,
          dateRange: {
            start: dateRange.start.toISOString().split('T')[0],
            end: dateRange.end.toISOString().split('T')[0],
          },
          teamIds: selectedTeams.length > 0 ? selectedTeams : undefined,
          metrics: selectedMetrics,
        }),
      });

      if (!response.ok) {
        throw new Error('Export failed');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report-${new Date().toISOString().split('T')[0]}.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleTeamToggle = (teamId: string) => {
    setSelectedTeams((prev) =>
      prev.includes(teamId) ? prev.filter((t) => t !== teamId) : [...prev, teamId]
    );
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Reports</h1>
        <div className="flex gap-2">
          <button
            onClick={() => handleExport('csv')}
            disabled={exporting || selectedMetrics.length === 0}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
          <button
            onClick={() => handleExport('pdf')}
            disabled={exporting || selectedMetrics.length === 0}
            className="px-4 py-2 border border-input rounded-md hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Date Range</CardTitle>
            </CardHeader>
            <CardContent>
              <DateRangePicker value={dateRange} onChange={setDateRange} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Team Selection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Select teams to include (leave empty for all)
                </p>
                <div className="flex flex-wrap gap-2">
                  {mockTeams.map((team) => (
                    <label
                      key={team.id}
                      className={`flex items-center gap-2 px-3 py-2 border rounded-md cursor-pointer transition-colors ${
                        selectedTeams.includes(team.id)
                          ? 'bg-primary/10 border-primary'
                          : 'bg-background hover:bg-muted border-input'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedTeams.includes(team.id)}
                        onChange={() => handleTeamToggle(team.id)}
                        className="sr-only"
                      />
                      <span className="text-sm">{team.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <MetricSelector selected={selectedMetrics} onChange={setSelectedMetrics} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <ReportPreview data={previewData} loading={loading} />
        </div>
      </div>
    </div>
  );
}
