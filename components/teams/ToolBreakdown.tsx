'use client';

import * as React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export interface ToolUsage {
  toolType: string;
  usage: number;
  color: string;
}

export interface ToolBreakdownProps {
  data: ToolUsage[];
  className?: string;
}

export function ToolBreakdown({ data, className }: ToolBreakdownProps) {
  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: {
    cx: number;
    cy: number;
    midAngle: number;
    innerRadius: number;
    outerRadius: number;
    percent: number;
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.05) return null;

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-xs font-medium"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const renderLegend = () => (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {data.map((item) => (
        <div key={item.toolType} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm">{item.toolType}</span>
          <span className="text-sm text-muted-foreground">
            ({item.usage}%)
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>Tool Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 flex justify-center">
          <PieChart width={300} height={200}>
            <Pie
              data={data}
              cx={150}
              cy={100}
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={80}
              dataKey="usage"
              nameKey="toolType"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => [`${value}%`, 'Usage']}
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px',
              }}
            />
          </PieChart>
        </div>
        {renderLegend()}
      </CardContent>
    </Card>
  );
}
