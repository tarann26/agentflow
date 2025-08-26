import * as React from 'react';
import { AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface CoachingAlert {
  id: string;
  type: 'low_adoption' | 'high_rejection' | 'underutilized';
  severity: 'info' | 'warning' | 'critical';
  message: string;
  recommendation: string;
  teamName: string;
  resolved: boolean;
}

export interface CoachingAlertsProps {
  alerts: CoachingAlert[];
  onResolve?: (alertId: string) => void;
  className?: string;
}

export function CoachingAlerts({ alerts, onResolve, className }: CoachingAlertsProps) {
  const sortedAlerts = [...alerts]
    .filter((a) => !a.resolved)
    .sort((a, b) => {
      const severityOrder = { critical: 0, warning: 1, info: 2 };
      return severityOrder[a.severity] - severityOrder[b.severity];
    });

  const getSeverityIcon = (severity: CoachingAlert['severity']) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'info':
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getSeverityBadge = (severity: CoachingAlert['severity']) => {
    const variants: Record<CoachingAlert['severity'], 'destructive' | 'default' | 'secondary'> = {
      critical: 'destructive',
      warning: 'default',
      info: 'secondary',
    };
    return <Badge variant={variants[severity]}>{severity}</Badge>;
  };

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>Coaching Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {sortedAlerts.length === 0 ? (
          <p className="text-muted-foreground text-sm">No active alerts</p>
        ) : (
          sortedAlerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-start gap-3 p-3 border rounded-lg"
            >
              {getSeverityIcon(alert.severity)}
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{alert.teamName}</span>
                  {getSeverityBadge(alert.severity)}
                </div>
                <p className="text-sm">{alert.message}</p>
                <p className="text-sm text-muted-foreground">
                  {alert.recommendation}
                </p>
              </div>
              {onResolve && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onResolve(alert.id)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
