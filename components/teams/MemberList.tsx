import * as React from 'react';
import { User, Star } from 'lucide-react';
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

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  metrics: {
    acceptanceRate: number;
    suggestionsAccepted: number;
  };
}

export interface MemberListProps {
  members: TeamMember[];
  className?: string;
}

export function MemberList({ members, className }: MemberListProps) {
  // Find top performer by acceptance rate
  const topPerformer = members.reduce((top, member) => {
    if (!top || member.metrics.acceptanceRate > top.metrics.acceptanceRate) {
      return member;
    }
    return top;
  }, null as TeamMember | null);

  const formatPercentage = (value: number) => {
    return `${(value * 100).toFixed(0)}%`;
  };

  return (
    <div className={cn(className)}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Acceptance Rate</TableHead>
            <TableHead>Suggestions Accepted</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => {
            const isTopPerformer = topPerformer?.id === member.id;
            return (
              <TableRow
                key={member.id}
                className={cn(isTopPerformer && 'bg-green-50 dark:bg-green-950/20')}
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    {member.name}
                    {isTopPerformer && (
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {member.email}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      member.metrics.acceptanceRate >= 0.8
                        ? 'default'
                        : member.metrics.acceptanceRate >= 0.6
                        ? 'secondary'
                        : 'destructive'
                    }
                  >
                    {formatPercentage(member.metrics.acceptanceRate)}
                  </Badge>
                </TableCell>
                <TableCell>{member.metrics.suggestionsAccepted}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
