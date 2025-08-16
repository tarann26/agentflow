# Task 10: Polish and Integration

## System Overview

This task completes the AgentFlow application by adding final polish, integration testing, and sample data. It includes creating a seed script with realistic mock data for development and demos, adding loading states and error boundaries across all pages, ensuring responsive design works across device sizes, and verifying all components integrate correctly. This ensures a production-ready, polished user experience.

## Files to Implement

### prisma/seed.ts

**Responsibilities:**
- Create sample teams with realistic names
- Create sample users assigned to teams
- Generate historical metrics data (30-90 days)
- Create quality gate records
- Generate coaching signals with various severities
- Idempotent execution (can be run multiple times safely)

**Public Interface:**
```typescript
// Run with: npx prisma db seed

async function main(): Promise<void>;
```

**Dependencies:**
- @prisma/client
- prisma from @/lib/db

**Example Usage:**
```bash
# Add to package.json:
# "prisma": { "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts" }

npx prisma db seed
```

### components/shared/LoadingSpinner.tsx

**Responsibilities:**
- Display a consistent loading spinner
- Support different sizes
- Accessible loading indicator

**Public Interface:**
```typescript
export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner(props: LoadingSpinnerProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils

**Example Usage:**
```tsx
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';

<LoadingSpinner size="lg" />
```

### components/shared/ErrorBoundary.tsx

**Responsibilities:**
- Catch React component errors
- Display user-friendly error message
- Provide retry functionality
- Log errors for debugging

**Public Interface:**
```typescript
export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
>;
```

**Dependencies:**
- Card components from @/components/ui/card
- Button from @/components/ui/button
- lucide-react icons (AlertTriangle, RefreshCw)

**Example Usage:**
```tsx
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';

<ErrorBoundary>
  <DashboardContent />
</ErrorBoundary>
```

### components/shared/EmptyState.tsx

**Responsibilities:**
- Display when no data is available
- Include helpful message and optional action
- Consistent styling across the app

**Public Interface:**
```typescript
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState(props: EmptyStateProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- Button from @/components/ui/button
- lucide-react icons

**Example Usage:**
```tsx
import { EmptyState } from '@/components/shared/EmptyState';
import { Users } from 'lucide-react';

<EmptyState
  icon={<Users className="h-12 w-12" />}
  title="No teams yet"
  description="Create your first team to start tracking metrics"
  action={{ label: 'Add Team', onClick: () => {} }}
/>
```

### app/loading.tsx

**Responsibilities:**
- Global loading UI for page transitions
- Display loading spinner centered on screen
- Consistent with app design

**Public Interface:**
```typescript
export default function Loading(): JSX.Element;
```

**Dependencies:**
- LoadingSpinner from @/components/shared/LoadingSpinner

**Example Usage:**
```tsx
// Automatically used by Next.js during page loads
```

### app/error.tsx

**Responsibilities:**
- Global error UI for unhandled errors
- Display user-friendly error message
- Provide reset functionality
- Log error details

**Public Interface:**
```typescript
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): JSX.Element;
```

**Dependencies:**
- Card components from @/components/ui/card
- Button from @/components/ui/button
- lucide-react icons

**Example Usage:**
```tsx
// Automatically used by Next.js when errors occur
```

### app/not-found.tsx

**Responsibilities:**
- Custom 404 page
- Helpful navigation back to dashboard
- Consistent with app design

**Public Interface:**
```typescript
export default function NotFound(): JSX.Element;
```

**Dependencies:**
- Card components from @/components/ui/card
- Button from @/components/ui/button
- lucide-react icons
- next/link

**Example Usage:**
```tsx
// Automatically used by Next.js for 404 errors
```

## Dependency Contracts (Read-Only)

### From All Previous Tasks

This task integrates and polishes work from all previous tasks:

```typescript
// Task 2: Database
import { prisma } from '@/lib/db';

// Task 3: Layout
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';

// Task 4: UI Components
import { Card, Button, Table, Badge, Alert, Select } from '@/components/ui/*';

// Task 5: Dashboard Components
import { AdoptionChart, MetricsCard, CoachingAlerts, TeamTable } from '@/components/dashboard/*';

// Task 6: API Routes
// GET /api/metrics
// GET /api/teams
// GET /api/teams/[id]

// Task 7: Team Components
import { MemberList, ToolBreakdown, QualityGateStatus } from '@/components/teams/*';

// Task 8: Reports Components
import { DateRangePicker, MetricSelector, ReportPreview } from '@/components/reports/*';
// POST /api/reports

// Task 9: Auth Components
import { UserNav, AuthProvider } from '@/components/auth/*';
```

### From Task 2: prisma/schema.prisma

```prisma
// All models for seed data
model Team { ... }
model User { ... }
model Metric { ... }
model QualityGate { ... }
model CoachingSignal { ... }
```

## Test Expectations

Tests should verify:
- Seed script creates expected number of teams
- Seed script creates metrics spanning date range
- Seed script can run multiple times without duplicating data
- LoadingSpinner renders at all sizes
- LoadingSpinner has accessible role="status"
- ErrorBoundary catches child component errors
- ErrorBoundary displays fallback on error
- ErrorBoundary reset clears error state
- EmptyState renders title and description
- EmptyState action button calls onClick
- Loading page renders loading spinner
- Error page renders error message
- Error page reset button calls reset function
- NotFound page renders 404 message
- NotFound page has link back to dashboard
- All pages render without hydration errors
- All pages are responsive (mobile, tablet, desktop)
- Navigation between pages works correctly
- API routes return data with seeded database
