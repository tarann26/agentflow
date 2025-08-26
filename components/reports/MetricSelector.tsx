'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type MetricType =
  | 'adoptionRate'
  | 'acceptanceRate'
  | 'timeToMerge'
  | 'codeChurn'
  | 'testCoverage'
  | 'lintingPassRate'
  | 'securityScore';

export interface MetricSelectorProps {
  selected: MetricType[];
  onChange: (metrics: MetricType[]) => void;
  className?: string;
}

interface MetricInfo {
  id: MetricType;
  label: string;
  category: 'Adoption' | 'Quality' | 'Productivity';
}

const metrics: MetricInfo[] = [
  { id: 'adoptionRate', label: 'Adoption Rate', category: 'Adoption' },
  { id: 'acceptanceRate', label: 'Acceptance Rate', category: 'Adoption' },
  { id: 'timeToMerge', label: 'Time to Merge', category: 'Productivity' },
  { id: 'codeChurn', label: 'Code Churn', category: 'Productivity' },
  { id: 'testCoverage', label: 'Test Coverage', category: 'Quality' },
  { id: 'lintingPassRate', label: 'Linting Pass Rate', category: 'Quality' },
  { id: 'securityScore', label: 'Security Score', category: 'Quality' },
];

const categories = ['Adoption', 'Productivity', 'Quality'] as const;

export function MetricSelector({ selected, onChange, className }: MetricSelectorProps): JSX.Element {
  const handleToggle = (metricId: MetricType) => {
    if (selected.includes(metricId)) {
      onChange(selected.filter((m) => m !== metricId));
    } else {
      onChange([...selected, metricId]);
    }
  };

  const getMetricsByCategory = (category: string): MetricInfo[] => {
    return metrics.filter((m) => m.category === category);
  };

  return (
    <div className={cn('space-y-4', className)}>
      {categories.map((category) => (
        <div key={category} className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">{category} Metrics</h4>
          <div className="flex flex-wrap gap-2">
            {getMetricsByCategory(category).map((metric) => (
              <label
                key={metric.id}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 border rounded-md cursor-pointer transition-colors',
                  selected.includes(metric.id)
                    ? 'bg-primary/10 border-primary'
                    : 'bg-background hover:bg-muted border-input'
                )}
              >
                <input
                  type="checkbox"
                  checked={selected.includes(metric.id)}
                  onChange={() => handleToggle(metric.id)}
                  className="sr-only"
                  aria-label={metric.label}
                />
                <div
                  className={cn(
                    'w-4 h-4 border rounded flex items-center justify-center',
                    selected.includes(metric.id)
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'border-input'
                  )}
                  role="checkbox"
                  aria-checked={selected.includes(metric.id)}
                  aria-label={metric.label}
                >
                  {selected.includes(metric.id) && (
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-sm">{metric.label}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
