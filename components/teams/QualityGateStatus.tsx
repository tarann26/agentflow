import * as React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export interface QualityGateData {
  testCoverage: number;
  lintingPassRate: number;
  securityScore: number;
}

export interface QualityGateStatusProps {
  data: QualityGateData;
  className?: string;
}

interface QualityMetric {
  label: string;
  value: number;
  threshold: { pass: number; warning: number };
  unit: string;
}

export function QualityGateStatus({ data, className }: QualityGateStatusProps) {
  const metrics: QualityMetric[] = [
    {
      label: 'Test Coverage',
      value: data.testCoverage,
      threshold: { pass: 80, warning: 60 },
      unit: '%',
    },
    {
      label: 'Linting Pass Rate',
      value: data.lintingPassRate,
      threshold: { pass: 95, warning: 85 },
      unit: '%',
    },
    {
      label: 'Security Score',
      value: data.securityScore,
      threshold: { pass: 80, warning: 60 },
      unit: '',
    },
  ];

  const getStatus = (value: number, threshold: { pass: number; warning: number }) => {
    if (value >= threshold.pass) return 'pass';
    if (value >= threshold.warning) return 'warning';
    return 'fail';
  };

  const getStatusIcon = (status: 'pass' | 'warning' | 'fail') => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'fail':
        return <XCircle className="h-5 w-5 text-red-500" />;
    }
  };

  const getProgressColor = (status: 'pass' | 'warning' | 'fail') => {
    switch (status) {
      case 'pass':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'fail':
        return 'bg-red-500';
    }
  };

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>Quality Gate Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {metrics.map((metric) => {
          const status = getStatus(metric.value, metric.threshold);
          return (
            <div key={metric.label} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getStatusIcon(status)}
                  <span className="font-medium">{metric.label}</span>
                </div>
                <span className="text-lg font-bold">
                  {metric.value}{metric.unit}
                </span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn(
                    'h-full transition-all duration-300',
                    getProgressColor(status)
                  )}
                  style={{ width: `${Math.min(metric.value, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0</span>
                <span>Target: {metric.threshold.pass}{metric.unit}</span>
                <span>100{metric.unit}</span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
