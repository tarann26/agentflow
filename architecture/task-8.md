# Task 8: Reports Page and Export API

## System Overview

This task creates the compliance and reporting functionality for AgentFlow. The reports page allows users to select date ranges, teams, and metrics to include in generated reports. The export API produces CSV and PDF formats suitable for audit trails and regulatory requirements in financial services environments. This addresses the "Compliance-Ready Export" feature requirement.

## Files to Implement

### app/reports/page.tsx

**Responsibilities:**
- Display report configuration interface
- Support date range selection
- Allow team selection (single or multiple)
- Allow metric selection for inclusion
- Preview report data before export
- Trigger CSV and PDF downloads

**Public Interface:**
```typescript
export default function ReportsPage(): JSX.Element;
```

**Dependencies:**
- Card components from @/components/ui/card
- Button from @/components/ui/button
- Select from @/components/ui/select
- Table components from @/components/ui/table
- fetch /api/reports

**Example Usage:**
```tsx
// This is a Next.js page - accessed at /reports
```

### app/api/reports/route.ts

**Responsibilities:**
- POST endpoint for generating reports
- Support CSV format export
- Support PDF format export (using simple HTML-to-PDF approach)
- Include audit metadata (generated date, user, filters applied)
- Return file download response with proper headers

**Public Interface:**
```typescript
// POST /api/reports
export interface ReportRequest {
  format: 'csv' | 'pdf';
  dateRange: {
    start: string; // ISO date
    end: string;   // ISO date
  };
  teamIds?: string[]; // if empty, include all teams
  metrics: Array<
    'adoptionRate' | 'acceptanceRate' | 'timeToMerge' |
    'codeChurn' | 'testCoverage' | 'lintingPassRate' | 'securityScore'
  >;
  includeCoachingSignals?: boolean;
}

export interface ReportMetadata {
  generatedAt: string;
  generatedBy: string;
  dateRange: {
    start: string;
    end: string;
  };
  teamsIncluded: number;
  recordCount: number;
}

export async function POST(request: Request): Promise<Response>;
```

**Dependencies:**
- prisma from @/lib/db (for production)
- next/server (NextResponse)

**Example Usage:**
```typescript
// Generate CSV report
fetch('/api/reports', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    format: 'csv',
    dateRange: { start: '2024-01-01', end: '2024-01-31' },
    teamIds: ['team-1', 'team-2'],
    metrics: ['adoptionRate', 'acceptanceRate', 'testCoverage'],
    includeCoachingSignals: true,
  }),
});
```

### components/reports/DateRangePicker.tsx

**Responsibilities:**
- Allow selection of start and end dates
- Provide preset ranges (Last 7 days, Last 30 days, Last quarter, Custom)
- Validate that end date is after start date
- Return selected range to parent component

**Public Interface:**
```typescript
export interface DateRange {
  start: Date;
  end: Date;
}

export interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  className?: string;
}

export function DateRangePicker(props: DateRangePickerProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Button from @/components/ui/button
- Select from @/components/ui/select
- lucide-react icons (Calendar)

**Example Usage:**
```tsx
import { DateRangePicker } from '@/components/reports/DateRangePicker';

const [dateRange, setDateRange] = useState({
  start: new Date('2024-01-01'),
  end: new Date('2024-01-31'),
});

<DateRangePicker value={dateRange} onChange={setDateRange} />
```

### components/reports/MetricSelector.tsx

**Responsibilities:**
- Display checkboxes/toggles for each available metric
- Group metrics by category (Adoption, Quality, Productivity)
- Return selected metrics to parent component

**Public Interface:**
```typescript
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

export function MetricSelector(props: MetricSelectorProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Card components from @/components/ui/card

**Example Usage:**
```tsx
import { MetricSelector } from '@/components/reports/MetricSelector';

const [metrics, setMetrics] = useState(['adoptionRate', 'acceptanceRate']);

<MetricSelector selected={metrics} onChange={setMetrics} />
```

### components/reports/ReportPreview.tsx

**Responsibilities:**
- Display preview of report data in table format
- Show sample rows before full export
- Include row count and estimated file size
- Show metadata that will be included in export

**Public Interface:**
```typescript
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

export function ReportPreview(props: ReportPreviewProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Card components from @/components/ui/card
- Table components from @/components/ui/table

**Example Usage:**
```tsx
import { ReportPreview } from '@/components/reports/ReportPreview';

<ReportPreview
  data={{
    headers: ['Team', 'Adoption Rate', 'Acceptance Rate'],
    rows: [
      ['Frontend', 85, 72],
      ['Backend', 62, 68],
    ],
    totalRows: 2,
    metadata: {
      generatedAt: '2024-01-15T10:30:00Z',
      dateRange: { start: '2024-01-01', end: '2024-01-31' },
      teamsIncluded: 2,
    },
  }}
/>
```

## Dependency Contracts (Read-Only)

### From Task 4: components/ui/* (Card, Button, Select, Table)

```typescript
// All UI components available
```

### From Task 2: lib/db.ts

```typescript
export const prisma: PrismaClient;
```

### From Task 2: prisma/schema.prisma

```prisma
model Team { ... }
model Metric { ... }
model QualityGate { ... }
model CoachingSignal { ... }
```

### From Task 6: app/api/teams/route.ts

```typescript
// GET /api/teams - for team selection dropdown
export interface TeamListResponse { ... }
```

## Test Expectations

Tests should verify:
- ReportsPage renders date range picker
- ReportsPage renders team selection
- ReportsPage renders metric checkboxes
- ReportsPage shows preview when configuration changes
- ReportsPage enables export buttons when valid config
- POST /api/reports returns CSV file with correct Content-Type
- POST /api/reports returns PDF file with correct Content-Type
- POST /api/reports includes all requested metrics in output
- POST /api/reports filters by date range correctly
- POST /api/reports filters by team IDs correctly
- POST /api/reports includes audit metadata in file
- POST /api/reports returns 400 for invalid request body
- DateRangePicker calls onChange with correct values
- DateRangePicker validates end date is after start date
- DateRangePicker presets set correct date ranges
- MetricSelector toggles metrics correctly
- MetricSelector groups metrics by category
- ReportPreview shows loading state
- ReportPreview displays headers and sample rows
- ReportPreview shows row count and metadata
