'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, Users, Zap, Shield, Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MetricsCard } from '@/components/dashboard/MetricsCard';
import { CoachingAlerts, CoachingAlert } from '@/components/dashboard/CoachingAlerts';
import { MemberList, TeamMember } from '@/components/teams/MemberList';
import { ToolBreakdown, ToolUsage } from '@/components/teams/ToolBreakdown';
import { QualityGateStatus, QualityGateData } from '@/components/teams/QualityGateStatus';

export interface TeamDetailPageProps {
  params: { id: string };
}

// Mock data - in production this would come from /api/teams/[id]
const mockTeamData = {
  id: 'team-1',
  name: 'Frontend Team',
  description: 'Building user interfaces and experiences',
  metrics: {
    adoptionRate: 0.85,
    acceptanceRate: 0.72,
    qualityScore: 88,
    activeUsers: 8,
  },
  members: [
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
    {
      id: 'user-3',
      name: 'Sarah Coder',
      email: 'sarah@example.com',
      metrics: { acceptanceRate: 0.68, suggestionsAccepted: 156 },
    },
    {
      id: 'user-4',
      name: 'Mike Builder',
      email: 'mike@example.com',
      metrics: { acceptanceRate: 0.71, suggestionsAccepted: 178 },
    },
  ] as TeamMember[],
  toolUsage: [
    { toolType: 'Copilot', usage: 55, color: '#3B82F6' },
    { toolType: 'Cursor', usage: 30, color: '#10B981' },
    { toolType: 'Cline', usage: 10, color: '#F59E0B' },
    { toolType: 'Other', usage: 5, color: '#6B7280' },
  ] as ToolUsage[],
  qualityGates: {
    testCoverage: 85.5,
    lintingPassRate: 98.2,
    securityScore: 92,
  } as QualityGateData,
  alerts: [
    {
      id: 'alert-1',
      type: 'high_rejection',
      severity: 'warning',
      message: 'Higher than average suggestion rejection rate detected',
      recommendation: 'Review AI suggestions quality and team training needs',
      teamName: 'Frontend Team',
      resolved: false,
    },
  ] as CoachingAlert[],
};

export default function TeamDetailPage({ params }: TeamDetailPageProps) {
  const team = mockTeamData;

  const formatPercentage = (value: number) => {
    return `${(value * 100).toFixed(0)}%`;
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Button variant="ghost" asChild className="w-fit">
          <Link href="/teams">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Teams
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">{team.name}</h1>
          <p className="text-muted-foreground">{team.description}</p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Adoption Rate"
          value={formatPercentage(team.metrics.adoptionRate)}
          change={5.2}
          changeLabel="vs last week"
          icon={<Target className="h-4 w-4" />}
        />
        <MetricsCard
          title="Acceptance Rate"
          value={formatPercentage(team.metrics.acceptanceRate)}
          change={-2.1}
          changeLabel="vs last week"
          icon={<Zap className="h-4 w-4" />}
        />
        <MetricsCard
          title="Quality Score"
          value={team.metrics.qualityScore}
          change={3.5}
          changeLabel="vs last week"
          icon={<Shield className="h-4 w-4" />}
        />
        <MetricsCard
          title="Active Users"
          value={team.metrics.activeUsers}
          icon={<Users className="h-4 w-4" />}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Member List */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
            </CardHeader>
            <CardContent>
              <MemberList members={team.members} />
            </CardContent>
          </Card>

          {/* Coaching Alerts */}
          <CoachingAlerts alerts={team.alerts} />
        </div>

        {/* Right Column - Charts and Quality */}
        <div className="space-y-6">
          <ToolBreakdown data={team.toolUsage} />
          <QualityGateStatus data={team.qualityGates} />
        </div>
      </div>
    </div>
  );
}
