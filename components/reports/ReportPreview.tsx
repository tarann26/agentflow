'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export interface PreviewData {
  headers: string[];
  rows: (string | number)[][];
  totalRows: number;
  metadata: {
    generatedAt: string;
    dateRange: { start: string; end: string };
    teamsIncluded: number;
  };
}

export interface ReportPreviewProps {
  data: PreviewData | null;
  loading?: boolean;
  className?: string;
}

export function ReportPreview({ data, loading, className }: ReportPreviewProps): JSX.Element {
  if (loading) {
    return (
      <Card className={cn(className)}>
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32" role="status">
            <div className="animate-pulse flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-muted-foreground">Loading preview...</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className={cn(className)}>
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32">
            <span className="text-sm text-muted-foreground">
              Configure report options to see a Preview
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <Card className={cn(className)}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Preview</CardTitle>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span>
            {data.metadata.dateRange.start} to {data.metadata.dateRange.end}
          </span>
          <span>{data.metadata.teamsIncluded} teams included</span>
          <span>{data.totalRows} rows</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                {data.headers.map((header, index) => (
                  <TableHead key={index}>{header}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.rows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <TableCell key={cellIndex}>
                      {typeof cell === 'number' ? cell.toString() : cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-4 text-xs text-muted-foreground">
          Generated at: {formatDate(data.metadata.generatedAt)}
        </div>
      </CardContent>
    </Card>
  );
}
