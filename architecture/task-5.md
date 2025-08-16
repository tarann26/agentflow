# Task 5: Dashboard Components and Main Page

## System Overview

This task implements the core dashboard experience for AgentFlow. The main page aggregates key metrics and visualizations: AdoptionChart shows AI tool usage trends over time using Recharts, MetricsCard displays KPIs with trend indicators, CoachingAlerts surfaces actionable recommendations, and TeamTable provides a sortable overview of team performance. Together, these components give Practice Leads immediate visibility into agentic coding adoption.

## Files to Implement

### components/dashboard/AdoptionChart.tsx

**Responsibilities:**
- Display usage trends over time as a line/area chart
- Show data for different AI tools (Copilot, Cursor, Cline)
- Support date range filtering (7d, 30d, 90d)
- Provide interactive tooltips on hover
- Responsive design for different screen sizes

**Public Interface:**
```typescript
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

export function AdoptionChart(props: AdoptionChartProps): JSX.Element;
```

**Dependencies:**
- recharts (LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend)
- cn() from @/lib/utils
- Card components from @/components/ui/card

**Example Usage:**
```tsx
import { AdoptionChart } from '@/components/dashboard/AdoptionChart';

const data = [
  { date: '2024-01-01', copilot: 45, cursor: 30, cline: 15, other: 10 },
  { date: '2024-01-02', copilot: 48, cursor: 32, cline: 18, other: 12 },
];

<AdoptionChart data={data} />
```

### components/dashboard/MetricsCard.tsx

**Responsibilities:**
- Display a single metric with title, value, and optional trend
- Show percentage change compared to previous period
- Use appropriate formatting (percentages, numbers)
- Include an icon for the metric type

**Public Interface:**
```typescript
export interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: number; // percentage change, positive or negative
  changeLabel?: string; // e.g., "vs last week"
  icon?: React.ReactNode;
  className?: string;
}

export function MetricsCard(props: MetricsCardProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Card components from @/components/ui/card
- lucide-react icons (TrendingUp, TrendingDown)

**Example Usage:**
```tsx
import { MetricsCard } from '@/components/dashboard/MetricsCard';
import { Zap } from 'lucide-react';

<MetricsCard
  title="Acceptance Rate"
  value="76.5%"
  change={5.2}
  changeLabel="vs last week"
  icon={<Zap className="h-4 w-4" />}
/>
```

### components/dashboard/CoachingAlerts.tsx

**Responsibilities:**
- Display a list of coaching signals/alerts
- Show severity level (info, warning, critical)
- Include actionable recommendations
- Allow dismissing/resolving alerts
- Sort by severity (critical first)

**Public Interface:**
```typescript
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

export function CoachingAlerts(props: CoachingAlertsProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Card components from @/components/ui/card
- Alert components from @/components/ui/alert
- Badge from @/components/ui/badge
- Button from @/components/ui/button
- lucide-react icons (AlertCircle, AlertTriangle, Info, X)

**Example Usage:**
```tsx
import { CoachingAlerts } from '@/components/dashboard/CoachingAlerts';

const alerts = [
  {
    id: '1',
    type: 'low_adoption',
    severity: 'warning',
    message: 'Backend team has low AI tool adoption (32%)',
    recommendation: 'Schedule enablement session focusing on Copilot for backend development',
    teamName: 'Backend',
    resolved: false,
  },
];

<CoachingAlerts alerts={alerts} onResolve={(id) => console.log('Resolved:', id)} />
```

### components/dashboard/TeamTable.tsx

**Responsibilities:**
- Display team overview in a sortable table
- Show key metrics per team (adoption rate, acceptance rate, quality score)
- Link to team detail view
- Support sorting by different columns

**Public Interface:**
```typescript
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

export function TeamTable(props: TeamTableProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Table components from @/components/ui/table
- Badge from @/components/ui/badge
- Button from @/components/ui/button
- next/link for navigation
- lucide-react icons (ArrowUpRight, TrendingUp, TrendingDown, Minus)

**Example Usage:**
```tsx
import { TeamTable } from '@/components/dashboard/TeamTable';

const teams = [
  {
    id: 'team-1',
    name: 'Frontend',
    memberCount: 8,
    adoptionRate: 0.85,
    acceptanceRate: 0.72,
    qualityScore: 88,
    trend: 'up',
  },
];

<TeamTable teams={teams} />
```

### app/page.tsx

**Responsibilities:**
- Compose dashboard components into the main page layout
- Fetch and pass data to child components
- Display page title and description
- Organize metrics in a responsive grid layout

**Public Interface:**
```typescript
export default function DashboardPage(): JSX.Element;
```

**Dependencies:**
- AdoptionChart from @/components/dashboard/AdoptionChart
- MetricsCard from @/components/dashboard/MetricsCard
- CoachingAlerts from @/components/dashboard/CoachingAlerts
- TeamTable from @/components/dashboard/TeamTable
- Card components from @/components/ui/card

**Example Usage:**
```tsx
// This is a Next.js page - accessed at /
```

## Dependency Contracts (Read-Only)

### From Task 3: components/layout/Header.tsx

```typescript
export function Header(props: HeaderProps): JSX.Element;
```

### From Task 3: components/layout/Sidebar.tsx

```typescript
export function Sidebar(props: SidebarProps): JSX.Element;
```

### From Task 4: components/ui/card.tsx

```typescript
export const Card: React.ForwardRefExoticComponent<CardProps>;
export const CardHeader: React.ForwardRefExoticComponent<CardProps>;
export const CardTitle: React.ForwardRefExoticComponent<...>;
export const CardContent: React.ForwardRefExoticComponent<CardProps>;
```

### From Task 4: components/ui/table.tsx

```typescript
export const Table, TableHeader, TableBody, TableRow, TableHead, TableCell;
```

### From Task 4: components/ui/badge.tsx

```typescript
export const Badge: React.FC<BadgeProps>;
```

### From Task 4: components/ui/button.tsx

```typescript
export const Button: React.ForwardRefExoticComponent<ButtonProps>;
```

### From Task 4: components/ui/alert.tsx

```typescript
export const Alert, AlertTitle, AlertDescription;
```

### From Task 2: lib/utils.ts

```typescript
export function cn(...inputs: ClassValue[]): string;
export function formatPercentage(value: number): string;
```

## Test Expectations

Tests should verify:
- AdoptionChart renders with provided data points
- AdoptionChart displays legend for all tool types
- AdoptionChart handles empty data gracefully
- MetricsCard displays title and value correctly
- MetricsCard shows positive change with up arrow and green styling
- MetricsCard shows negative change with down arrow and red styling
- CoachingAlerts renders list of alerts sorted by severity
- CoachingAlerts calls onResolve callback when dismiss button clicked
- CoachingAlerts applies correct styling based on severity level
- TeamTable renders all teams with correct data
- TeamTable links to team detail page with correct href
- TeamTable displays trend indicators correctly
- DashboardPage composes all components together
- DashboardPage renders without errors with mock data
