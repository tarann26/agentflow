# AgentFlow - Technical Specification

## Tech Stack

- **Language**: TypeScript
- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **UI**: Tailwind CSS + shadcn/ui
- **Charts**: Recharts
- **Authentication**: NextAuth.js

## Features

### 1. Adoption Dashboard
Real-time visualization of AI tool usage across teams. Shows usage trends, active users, and tool breakdown (Copilot, Cursor, etc.).

### 2. Productivity Metrics
Displays key metrics: acceptance rates, time-to-merge, code churn. Aggregated from Git commit metadata.

### 3. Quality Tracking
Shows how AI-assisted code performs against quality gates: test coverage, linting pass rates, security scan results.

### 4. Coaching Signals
Highlights teams with low adoption or high rejection rates. Provides actionable recommendations.

### 5. Reports Export
CSV/PDF export of metrics for compliance and audit purposes.

## File Structure

```
/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              # Main dashboard
│   ├── api/
│   │   ├── metrics/route.ts  # Metrics API
│   │   ├── teams/route.ts    # Teams API
│   │   └── reports/route.ts  # Export API
│   ├── teams/
│   │   └── page.tsx          # Team drill-down
│   └── reports/
│       └── page.tsx          # Reports page
├── components/
│   ├── ui/                   # shadcn components
│   ├── dashboard/
│   │   ├── AdoptionChart.tsx
│   │   ├── MetricsCard.tsx
│   │   ├── CoachingAlerts.tsx
│   │   └── TeamTable.tsx
│   └── layout/
│       ├── Header.tsx
│       └── Sidebar.tsx
├── lib/
│   ├── db.ts                 # Prisma client
│   └── utils.ts
├── prisma/
│   └── schema.prisma
├── public/
├── .env.example
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@prisma/client": "^5.0.0",
    "next-auth": "^4.24.0",
    "recharts": "^2.10.0",
    "tailwindcss": "^3.4.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "lucide-react": "^0.300.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "prisma": "^5.0.0"
  }
}
```

## How to Run

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with DATABASE_URL and NEXTAUTH_SECRET

# Initialize database
npx prisma generate
npx prisma db push

# Run development server
npm run dev
```

Open http://localhost:3000 to view the dashboard.
