import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface TeamMetricsSummary {
  id: string;
  name: string;
  memberCount: number;
  adoptionRate: number;
  acceptanceRate: number;
  qualityScore: number;
  trend: 'up' | 'down' | 'stable';
}

export interface TeamTableProps {
  teams: TeamMetricsSummary[];
  className?: string;
}

export function TeamTable({ teams, className }: TeamTableProps) {
  const getTrendIcon = (trend: TeamMetricsSummary['trend']) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      case 'stable':
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatPercentage = (value: number) => {
    return `${(value * 100).toFixed(0)}%`;
  };

  return (
    <div className={cn(className)}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Team</TableHead>
            <TableHead>Members</TableHead>
            <TableHead>Adoption</TableHead>
            <TableHead>Acceptance</TableHead>
            <TableHead>Quality Score</TableHead>
            <TableHead>Trend</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {teams.map((team) => (
            <TableRow key={team.id}>
              <TableCell className="font-medium">
                <Link href={`/teams/${team.id}`}>{team.name}</Link>
              </TableCell>
              <TableCell>{team.memberCount}</TableCell>
              <TableCell>{formatPercentage(team.adoptionRate)}</TableCell>
              <TableCell>{formatPercentage(team.acceptanceRate)}</TableCell>
              <TableCell>
                <Badge variant={team.qualityScore >= 80 ? 'default' : 'secondary'}>
                  {team.qualityScore}
                </Badge>
              </TableCell>
              <TableCell>{getTrendIcon(team.trend)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/teams/${team.id}`}>
                    View <ArrowUpRight className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
