# Task 7: Teams Drill-Down Page

## System Overview

This task creates the team-focused pages in AgentFlow, allowing users to drill down from the main dashboard into specific team performance. The teams list page shows all teams with filterable/sortable metrics, while the team detail page provides comprehensive analytics for a single team including member activity, historical trends, and tool-specific breakdowns. This enables Practice Leads to identify and address team-specific adoption challenges.

## Files to Implement

### app/teams/page.tsx

**Responsibilities:**
- Display a searchable/filterable list of all teams
- Show key metrics for each team (adoption, acceptance, quality)
- Support sorting by different metrics
- Link to individual team detail pages
- Include search functionality for team names

**Public Interface:**
```typescript
export default function TeamsPage(): JSX.Element;
```

**Dependencies:**
- TeamTable from @/components/dashboard/TeamTable
- Card components from @/components/ui/card
- Button from @/components/ui/button
- Select from @/components/ui/select
- fetch /api/teams

**Example Usage:**
```tsx
// This is a Next.js page - accessed at /teams
```

### app/teams/[id]/page.tsx

**Responsibilities:**
- Display comprehensive metrics for a single team
- Show member list with individual performance
- Display historical trends (line chart)
- Show tool-specific adoption breakdown (pie/bar chart)
- Display quality gate status
- List coaching signals specific to this team

**Public Interface:**
```typescript
export interface TeamDetailPageProps {
  params: { id: string };
}

export default function TeamDetailPage(props: TeamDetailPageProps): JSX.Element;
```

**Dependencies:**
- Card components from @/components/ui/card
- Table components from @/components/ui/table
- Badge from @/components/ui/badge
- Button from @/components/ui/button
- MetricsCard from @/components/dashboard/MetricsCard
- CoachingAlerts from @/components/dashboard/CoachingAlerts
- recharts (LineChart, PieChart, BarChart)
- lucide-react icons
- fetch /api/teams/[id]

**Example Usage:**
```tsx
// This is a Next.js page - accessed at /teams/team-123
```

### components/teams/MemberList.tsx

**Responsibilities:**
- Display team members in a table or card grid
- Show individual metrics (acceptance rate, suggestions accepted)
- Visual indicators for top performers
- Sort by different metrics

**Public Interface:**
```typescript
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

export function MemberList(props: MemberListProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Table components from @/components/ui/table
- Badge from @/components/ui/badge
- lucide-react icons (User, Star)

**Example Usage:**
```tsx
import { MemberList } from '@/components/teams/MemberList';

const members = [
  {
    id: 'user-1',
    name: 'Jane Developer',
    email: 'jane@example.com',
    metrics: { acceptanceRate: 0.82, suggestionsAccepted: 245 }
  }
];

<MemberList members={members} />
```

### components/teams/ToolBreakdown.tsx

**Responsibilities:**
- Display a pie chart or bar chart of tool usage
- Show percentage breakdown by tool (Copilot, Cursor, Cline, Other)
- Include legend with counts and percentages

**Public Interface:**
```typescript
export interface ToolUsage {
  toolType: string;
  usage: number; // percentage or count
  color: string;
}

export interface ToolBreakdownProps {
  data: ToolUsage[];
  className?: string;
}

export function ToolBreakdown(props: ToolBreakdownProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- recharts (PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip)
- Card components from @/components/ui/card

**Example Usage:**
```tsx
import { ToolBreakdown } from '@/components/teams/ToolBreakdown';

const data = [
  { toolType: 'Copilot', usage: 55, color: '#3B82F6' },
  { toolType: 'Cursor', usage: 30, color: '#10B981' },
  { toolType: 'Cline', usage: 10, color: '#F59E0B' },
  { toolType: 'Other', usage: 5, color: '#6B7280' },
];

<ToolBreakdown data={data} />
```

### components/teams/QualityGateStatus.tsx

**Responsibilities:**
- Display quality gate metrics (test coverage, linting, security)
- Show pass/fail status with visual indicators
- Include progress bars or gauge visualizations

**Public Interface:**
```typescript
export interface QualityGateData {
  testCoverage: number;
  lintingPassRate: number;
  securityScore: number;
}

export interface QualityGateStatusProps {
  data: QualityGateData;
  className?: string;
}

export function QualityGateStatus(props: QualityGateStatusProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Card components from @/components/ui/card
- lucide-react icons (CheckCircle, XCircle, AlertCircle)

**Example Usage:**
```tsx
import { QualityGateStatus } from '@/components/teams/QualityGateStatus';

<QualityGateStatus
  data={{
    testCoverage: 85.5,
    lintingPassRate: 98.2,
    securityScore: 92,
  }}
/>
```

## Dependency Contracts (Read-Only)

### From Task 5: components/dashboard/MetricsCard.tsx

```typescript
export interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  className?: string;
}
export function MetricsCard(props: MetricsCardProps): JSX.Element;
```

### From Task 5: components/dashboard/CoachingAlerts.tsx

```typescript
export interface CoachingAlert { ... }
export interface CoachingAlertsProps {
  alerts: CoachingAlert[];
  onResolve?: (alertId: string) => void;
  className?: string;
}
export function CoachingAlerts(props: CoachingAlertsProps): JSX.Element;
```

### From Task 5: components/dashboard/TeamTable.tsx

```typescript
export interface TeamMetricsSummary { ... }
export interface TeamTableProps {
  teams: TeamMetricsSummary[];
  className?: string;
}
export function TeamTable(props: TeamTableProps): JSX.Element;
```

### From Task 4: components/ui/* (Card, Table, Badge, Button, Select)

```typescript
// All UI components available
```

### From Task 6: app/api/teams/route.ts

```typescript
// GET /api/teams - returns TeamListResponse
export interface TeamListResponse { ... }
```

### From Task 6: app/api/teams/[id]/route.ts

```typescript
// GET /api/teams/:id - returns TeamDetailResponse
export interface TeamDetailResponse { ... }
```

## Test Expectations

Tests should verify:
- TeamsPage renders list of teams
- TeamsPage search filters teams by name
- TeamsPage sorting changes team order
- TeamDetailPage renders team name and description
- TeamDetailPage displays metrics cards with correct values
- TeamDetailPage shows member list
- TeamDetailPage shows tool breakdown chart
- TeamDetailPage shows quality gate status
- TeamDetailPage shows coaching alerts for the team
- TeamDetailPage handles loading state
- TeamDetailPage handles non-existent team (404)
- MemberList renders all members with correct data
- MemberList highlights top performers
- ToolBreakdown renders pie chart with all tool types
- ToolBreakdown displays percentages in legend
- QualityGateStatus shows correct pass/fail indicators
- QualityGateStatus displays progress bars correctly
