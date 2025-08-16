# Task 2: Database Schema and Prisma Setup

## System Overview

This task establishes the data layer for AgentFlow using Prisma ORM with PostgreSQL. It defines the core data models: Teams (organizational units), Users (individual contributors), Metrics (productivity measurements), QualityGates (code quality indicators), and CoachingSignals (actionable recommendations). The Prisma client singleton ensures efficient database connections across the application.

## Files to Implement

### prisma/schema.prisma

**Responsibilities:**
- Define database connection configuration
- Create Team model for organizational units
- Create User model for individual contributors
- Create Metric model for productivity measurements
- Create QualityGate model for code quality tracking
- Create CoachingSignal model for recommendations
- Define relationships between models
- Set up appropriate indexes for query performance

**Public Interface:**
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Team {
  id          String   @id @default(cuid())
  name        String
  description String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  users       User[]
  metrics     Metric[]
  qualityGates QualityGate[]
  coachingSignals CoachingSignal[]
}

model User {
  id          String   @id @default(cuid())
  email       String   @unique
  name        String?
  teamId      String?
  team        Team?    @relation(fields: [teamId], references: [id])
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Metric {
  id              String   @id @default(cuid())
  teamId          String
  team            Team     @relation(fields: [teamId], references: [id])
  date            DateTime
  toolType        String   // 'copilot' | 'cursor' | 'cline' | 'other'
  acceptanceRate  Float
  suggestionsShown Int
  suggestionsAccepted Int
  timeToMerge     Float?   // hours
  codeChurn       Float?   // percentage
  createdAt       DateTime @default(now())
}

model QualityGate {
  id              String   @id @default(cuid())
  teamId          String
  team            Team     @relation(fields: [teamId], references: [id])
  date            DateTime
  testCoverage    Float    // percentage
  lintingPassRate Float    // percentage
  securityScore   Float    // 0-100
  createdAt       DateTime @default(now())
}

model CoachingSignal {
  id          String   @id @default(cuid())
  teamId      String
  team        Team     @relation(fields: [teamId], references: [id])
  type        String   // 'low_adoption' | 'high_rejection' | 'underutilized'
  severity    String   // 'info' | 'warning' | 'critical'
  message     String
  recommendation String
  resolved    Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

**Dependencies:**
- DATABASE_URL environment variable from .env

**Example Usage:**
```typescript
import { prisma } from '@/lib/db';

const teams = await prisma.team.findMany({
  include: { metrics: true }
});
```

### lib/db.ts

**Responsibilities:**
- Create Prisma client singleton to prevent multiple instances
- Handle development hot-reload scenarios
- Export typed Prisma client for use across the application

**Public Interface:**
```typescript
import { PrismaClient } from '@prisma/client';

declare global {
  var prisma: PrismaClient | undefined;
}

export const prisma: PrismaClient;
```

**Dependencies:**
- @prisma/client (generated from schema)

**Example Usage:**
```typescript
import { prisma } from '@/lib/db';

// Query teams
const teams = await prisma.team.findMany();

// Create a metric
const metric = await prisma.metric.create({
  data: {
    teamId: 'team-123',
    date: new Date(),
    toolType: 'copilot',
    acceptanceRate: 0.75,
    suggestionsShown: 100,
    suggestionsAccepted: 75,
  }
});
```

### lib/utils.ts

**Responsibilities:**
- Provide cn() helper for conditional class names (Tailwind + clsx + tailwind-merge)
- Define common utility functions used across the application
- Format dates, numbers, and percentages consistently

**Public Interface:**
```typescript
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string;

export function formatPercentage(value: number): string;
export function formatDate(date: Date | string): string;
export function formatNumber(value: number): string;
```

**Dependencies:**
- clsx
- tailwind-merge

**Example Usage:**
```typescript
import { cn, formatPercentage } from '@/lib/utils';

// Conditional classes
<div className={cn('base-class', isActive && 'active-class')}>

// Format values
const display = formatPercentage(0.756); // "75.6%"
```

## Dependency Contracts (Read-Only)

### From Task 1: package.json

```json
{
  "dependencies": {
    "@prisma/client": "^5.0.0"
  },
  "devDependencies": {
    "prisma": "^5.0.0"
  }
}
```

### From Task 1: .env.example

```env
DATABASE_URL="postgresql://user:password@localhost:5432/agentflow"
```

## Test Expectations

Tests should verify:
- Prisma schema is valid and can generate client
- db.ts exports a valid PrismaClient instance
- cn() merges Tailwind classes correctly without conflicts
- formatPercentage() returns properly formatted percentage strings
- formatDate() returns consistently formatted date strings
- formatNumber() returns properly formatted numbers with appropriate separators
- Prisma client singleton prevents multiple instances in development
