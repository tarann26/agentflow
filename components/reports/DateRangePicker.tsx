'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface DateRange {
  start: Date;
  end: Date;
}

export interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  className?: string;
}

type PresetKey = 'last7days' | 'last30days' | 'lastQuarter' | 'custom';

interface Preset {
  label: string;
  getValue: () => DateRange;
}

const presets: Record<PresetKey, Preset> = {
  last7days: {
    label: 'Last 7 days',
    getValue: () => {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 7);
      return { start, end };
    },
  },
  last30days: {
    label: 'Last 30 days',
    getValue: () => {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 30);
      return { start, end };
    },
  },
  lastQuarter: {
    label: 'Last quarter',
    getValue: () => {
      const end = new Date();
      const start = new Date();
      start.setMonth(start.getMonth() - 3);
      return { start, end };
    },
  },
  custom: {
    label: 'Custom',
    getValue: () => {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 30);
      return { start, end };
    },
  },
};

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function DateRangePicker({ value, onChange, className }: DateRangePickerProps): JSX.Element {
  const [selectedPreset, setSelectedPreset] = React.useState<PresetKey>('custom');

  const handlePresetChange = (preset: PresetKey) => {
    setSelectedPreset(preset);
    if (preset !== 'custom') {
      onChange(presets[preset].getValue());
    }
  };

  const handleStartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStart = new Date(e.target.value);
    if (!isNaN(newStart.getTime())) {
      setSelectedPreset('custom');
      onChange({ start: newStart, end: value.end });
    }
  };

  const handleEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEnd = new Date(e.target.value);
    if (!isNaN(newEnd.getTime())) {
      setSelectedPreset('custom');
      onChange({ start: value.start, end: newEnd });
    }
  };

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <div className="flex gap-2">
        {(Object.keys(presets) as PresetKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handlePresetChange(key)}
            className={cn(
              'px-3 py-1 text-sm rounded-md border transition-colors',
              selectedPreset === key
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background hover:bg-muted border-input'
            )}
          >
            {presets[key].label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="start-date" className="text-sm font-medium">
            Date Start
          </label>
          <input
            id="start-date"
            type="date"
            value={formatDate(value.start)}
            onChange={handleStartChange}
            className="px-3 py-2 border rounded-md bg-background"
            placeholder="Start date"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="end-date" className="text-sm font-medium">
            Date End
          </label>
          <input
            id="end-date"
            type="date"
            value={formatDate(value.end)}
            onChange={handleEndChange}
            className="px-3 py-2 border rounded-md bg-background"
            placeholder="End date"
          />
        </div>
      </div>
    </div>
  );
}
