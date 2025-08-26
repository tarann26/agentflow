'use client';

import * as React from 'react';
import { useState, useMemo } from 'react';
import { Search, ArrowUpDown } from 'lucide-react';
import { TeamTable, TeamMetricsSummary } from '@/components/dashboard/TeamTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Mock data for teams - in production this would come from /api/teams
const mockTeams: TeamMetricsSummary[] = [
  {
    id: 'team-1',
    name: 'Frontend Team',
    memberCount: 8,
    adoptionRate: 0.85,
    acceptanceRate: 0.72,
    qualityScore: 88,
    trend: 'up',
  },
  {
    id: 'team-2',
    name: 'Backend Team',
    memberCount: 6,
    adoptionRate: 0.65,
    acceptanceRate: 0.68,
    qualityScore: 82,
    trend: 'stable',
  },
  {
    id: 'team-3',
    name: 'DevOps Team',
    memberCount: 4,
    adoptionRate: 0.78,
    acceptanceRate: 0.81,
    qualityScore: 91,
    trend: 'up',
  },
  {
    id: 'team-4',
    name: 'Mobile Team',
    memberCount: 5,
    adoptionRate: 0.52,
    acceptanceRate: 0.55,
    qualityScore: 75,
    trend: 'down',
  },
  {
    id: 'team-5',
    name: 'Data Team',
    memberCount: 7,
    adoptionRate: 0.71,
    acceptanceRate: 0.69,
    qualityScore: 85,
    trend: 'stable',
  },
];

type SortField = 'name' | 'adoptionRate' | 'acceptanceRate' | 'qualityScore';
type SortDirection = 'asc' | 'desc';

export default function TeamsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const filteredAndSortedTeams = useMemo(() => {
    let teams = [...mockTeams];

    // Filter by search query
    if (searchQuery) {
      teams = teams.filter((team) =>
        team.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort teams
    teams.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else {
        comparison = a[sortField] - b[sortField];
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return teams;
  }, [searchQuery, sortField, sortDirection]);

  const toggleSortDirection = () => {
    setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Teams</h1>
        <p className="text-muted-foreground">
          View and manage team performance metrics
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <CardTitle>All Teams</CardTitle>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search teams..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 border rounded-md w-full sm:w-64 bg-background"
                />
              </div>
              <Select
                value={sortField}
                onValueChange={(value: SortField) => setSortField(value)}
              >
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="adoptionRate">Adoption Rate</SelectItem>
                  <SelectItem value="acceptanceRate">Acceptance Rate</SelectItem>
                  <SelectItem value="qualityScore">Quality Score</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleSortDirection}
                title={`Sort ${sortDirection === 'asc' ? 'descending' : 'ascending'}`}
              >
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <TeamTable teams={filteredAndSortedTeams} />
        </CardContent>
      </Card>
    </div>
  );
}
