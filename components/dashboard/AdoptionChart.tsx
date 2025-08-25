'use client';

import * as React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { cn } from '@/lib/utils';

export interface AdoptionDataPoint {
  date: string;
  copilot: number;
  cursor: number;
  cline: number;
  other: number;
}

export interface AdoptionChartProps {
  data: AdoptionDataPoint[];
  className?: string;
}

export function AdoptionChart({ data, className }: AdoptionChartProps) {
  if (data.length === 0) {
    return (
      <div className={cn('flex items-center justify-center h-64 text-muted-foreground', className)}>
        No data available
      </div>
    );
  }

  return (
    <div className={cn('w-full h-80', className)}>
      <AreaChart
        width={800}
        height={300}
        data={data}
        margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area
          type="monotone"
          dataKey="copilot"
          stackId="1"
          stroke="#8884d8"
          fill="#8884d8"
          name="copilot"
        />
        <Area
          type="monotone"
          dataKey="cursor"
          stackId="1"
          stroke="#82ca9d"
          fill="#82ca9d"
          name="cursor"
        />
        <Area
          type="monotone"
          dataKey="cline"
          stackId="1"
          stroke="#ffc658"
          fill="#ffc658"
          name="cline"
        />
        <Area
          type="monotone"
          dataKey="other"
          stackId="1"
          stroke="#ff7300"
          fill="#ff7300"
          name="other"
        />
      </AreaChart>
    </div>
  );
}
