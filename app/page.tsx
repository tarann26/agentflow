'use client';

import * as React from 'react';
import { MetricsCard } from '@/components/dashboard/MetricsCard';
import { AdoptionChart } from '@/components/dashboard/AdoptionChart';
import { TeamTable, TeamMetricsSummary } from '@/components/dashboard/TeamTable';
import { CoachingAlerts, CoachingAlert } from '@/components/dashboard/CoachingAlerts';
import { Activity, Users, CheckCircle, TrendingUp } from 'lucide-react';

// Mock data for the dashboard
const mockAdoptionData = [
  { date: '2024-01-01', copilot: 45, cursor: 30, cline: 15, other: 10 },
  { date: '2024-01-02', copilot: 48, cursor: 32, cline: 18, other: 12 },
  { date: '2024-01-03', copilot: 50, cursor: 35, cline: 20, other: 15 },
  { date: '2024-01-04', copilot: 52, cursor: 38, cline: 22, other: 14 },
  { date: '2024-01-05', copilot: 55, cursor: 40, cline: 25, other: 16 },
];

const mockTeams: TeamMetricsSummary[] = [
  {
    id: 'team-1',
    name: 'Frontend',
    memberCount: 8,
    adoptionRate: 0.85,
    acceptanceRate: 0.72,
    qualityScore: 88,
    trend: 'up',
  },
  {
    id: 'team-2',
    name: 'Backend',
    memberCount: 6,
    adoptionRate: 0.65,
    acceptanceRate: 0.68,
    qualityScore: 82,
    trend: 'down',
  },
  {
    id: 'team-3',
    name: 'Platform',
    memberCount: 4,
    adoptionRate: 0.78,
    acceptanceRate: 0.75,
    qualityScore: 85,
    trend: 'stable',
  },
];

const mockAlerts: CoachingAlert[] = [
  {
    id: '1',
    type: 'low_adoption',
    severity: 'warning',
    message: 'Backend team has low AI tool adoption (32%)',
    recommendation: 'Schedule enablement session',
    teamName: 'Backend',
    resolved: false,
  },
  {
    id: '2',
    type: 'high_rejection',
    severity: 'critical',
    message: 'Frontend team has high rejection percentage (45%)',
    recommendation: 'Review code review practices',
    teamName: 'Frontend',
    resolved: false,
  },
];

export default function DashboardPage() {
  const [alerts, setAlerts] = React.useState(mockAlerts);

  const handleResolveAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Track AI coding tool adoption across your engineering teams
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricsCard
          title="Adoption Rate"
          value="76.5%"
          change={5.2}
          changeLabel="vs last week"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <MetricsCard
          title="Acceptance"
          value="68.3%"
          change={2.1}
          changeLabel="vs last week"
          icon={<CheckCircle className="h-4 w-4" />}
        />
        <MetricsCard
          title="Active Users"
          value={142}
          change={12}
          changeLabel="new this week"
          icon={<Users className="h-4 w-4" />}
        />
        <MetricsCard
          title="Suggestions"
          value="1,234"
          change={-3.2}
          changeLabel="vs last week"
          icon={<Activity className="h-4 w-4" />}
        />
      </div>

      {/* Adoption Chart */}
      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold mb-4">Tool Adoption Over Time</h2>
        <AdoptionChart data={mockAdoptionData} />
      </div>

      {/* Team Table */}
      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold mb-4">Team Performance</h2>
        <TeamTable teams={mockTeams} />
      </div>

      {/* Coaching Alerts Section */}
      <div>
        <CoachingAlerts alerts={alerts} onResolve={handleResolveAlert} />
      </div>
    </div>
  );
}
