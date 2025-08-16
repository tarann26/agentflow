# Task 6: API Routes for Metrics and Teams

## System Overview

This task creates the backend API layer for AgentFlow, providing RESTful endpoints for fetching metrics and team data. The metrics route returns productivity measurements with filtering and aggregation options, while the teams route provides team information and statistics. Both routes include mock data for development, with the structure designed to easily swap in real database queries via Prisma.

## Files to Implement

### app/api/metrics/route.ts

**Responsibilities:**
- GET endpoint for fetching metrics data
- Support filtering by date range, team, and tool type
- Return aggregated metrics (acceptance rate, time to merge, code churn)
- Include trend data for charts
- Return mock data in development

**Public Interface:**
```typescript
// GET /api/metrics
// Query parameters:
//   - startDate?: string (ISO date)
//   - endDate?: string (ISO date)
//   - teamId?: string
//   - toolType?: 'copilot' | 'cursor' | 'cline' | 'other'

export interface MetricsResponse {
  summary: {
    totalAcceptanceRate: number;
    averageTimeToMerge: number;
    totalSuggestionsShown: number;
    totalSuggestionsAccepted: number;
    codeChurnReduction: number;
  };
  trends: Array<{
    date: string;
    acceptanceRate: number;
    suggestionsAccepted: number;
  }>;
  byTool: Array<{
    toolType: string;
    acceptanceRate: number;
    suggestionsShown: number;
    suggestionsAccepted: number;
  }>;
}

export async function GET(request: Request): Promise<Response>;
```

**Dependencies:**
- prisma from @/lib/db (for production)
- next/server (NextResponse)

**Example Usage:**
```typescript
// Fetch all metrics
fetch('/api/metrics');

// Fetch metrics for a specific team
fetch('/api/metrics?teamId=team-123');

// Fetch metrics for a date range
fetch('/api/metrics?startDate=2024-01-01&endDate=2024-01-31');
```

### app/api/teams/route.ts

**Responsibilities:**
- GET endpoint for fetching team list with metrics summary
- Support pagination and sorting
- Include member counts and key performance indicators
- Return mock data in development

**Public Interface:**
```typescript
// GET /api/teams
// Query parameters:
//   - page?: number (default: 1)
//   - limit?: number (default: 10)
//   - sortBy?: 'name' | 'adoptionRate' | 'acceptanceRate' | 'qualityScore'
//   - order?: 'asc' | 'desc'

export interface TeamListResponse {
  teams: Array<{
    id: string;
    name: string;
    description: string | null;
    memberCount: number;
    metrics: {
      adoptionRate: number;
      acceptanceRate: number;
      averageTimeToMerge: number;
      qualityScore: number;
    };
    trend: 'up' | 'down' | 'stable';
  }>;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function GET(request: Request): Promise<Response>;
```

**Dependencies:**
- prisma from @/lib/db (for production)
- next/server (NextResponse)

**Example Usage:**
```typescript
// Fetch all teams
fetch('/api/teams');

// Fetch teams sorted by adoption rate
fetch('/api/teams?sortBy=adoptionRate&order=desc');

// Fetch paginated teams
fetch('/api/teams?page=2&limit=5');
```

### app/api/teams/[id]/route.ts

**Responsibilities:**
- GET endpoint for fetching detailed team information
- Include full member list with individual stats
- Include historical metrics for the team
- Include coaching signals for the team

**Public Interface:**
```typescript
// GET /api/teams/:id

export interface TeamDetailResponse {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  members: Array<{
    id: string;
    name: string;
    email: string;
    metrics: {
      acceptanceRate: number;
      suggestionsAccepted: number;
    };
  }>;
  metrics: {
    current: {
      adoptionRate: number;
      acceptanceRate: number;
      averageTimeToMerge: number;
      qualityScore: number;
    };
    history: Array<{
      date: string;
      adoptionRate: number;
      acceptanceRate: number;
    }>;
  };
  qualityGates: {
    testCoverage: number;
    lintingPassRate: number;
    securityScore: number;
  };
  coachingSignals: Array<{
    id: string;
    type: string;
    severity: string;
    message: string;
    recommendation: string;
    resolved: boolean;
  }>;
}

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
): Promise<Response>;
```

**Dependencies:**
- prisma from @/lib/db (for production)
- next/server (NextResponse)

**Example Usage:**
```typescript
// Fetch team details
fetch('/api/teams/team-123');
```

## Dependency Contracts (Read-Only)

### From Task 2: lib/db.ts

```typescript
import { PrismaClient } from '@prisma/client';
export const prisma: PrismaClient;
```

### From Task 2: prisma/schema.prisma

```prisma
model Team {
  id          String   @id @default(cuid())
  name        String
  description String?
  users       User[]
  metrics     Metric[]
  qualityGates QualityGate[]
  coachingSignals CoachingSignal[]
}

model Metric {
  id              String   @id @default(cuid())
  teamId          String
  date            DateTime
  toolType        String
  acceptanceRate  Float
  suggestionsShown Int
  suggestionsAccepted Int
  timeToMerge     Float?
  codeChurn       Float?
}

model QualityGate {
  id              String   @id @default(cuid())
  teamId          String
  date            DateTime
  testCoverage    Float
  lintingPassRate Float
  securityScore   Float
}

model CoachingSignal {
  id          String   @id @default(cuid())
  teamId      String
  type        String
  severity    String
  message     String
  recommendation String
  resolved    Boolean
}
```

## Test Expectations

Tests should verify:
- GET /api/metrics returns valid MetricsResponse structure
- GET /api/metrics filters by teamId correctly
- GET /api/metrics filters by date range correctly
- GET /api/metrics returns correct summary calculations
- GET /api/teams returns valid TeamListResponse structure
- GET /api/teams respects pagination parameters
- GET /api/teams sorts by specified field and order
- GET /api/teams/[id] returns valid TeamDetailResponse
- GET /api/teams/[id] returns 404 for non-existent team
- All endpoints return proper Content-Type header
- All endpoints handle errors gracefully with appropriate status codes
