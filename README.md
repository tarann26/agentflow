# AgentFlow

A real-time analytics dashboard for tracking AI-assisted development tool adoption across engineering teams. AgentFlow provides visibility into how tools like GitHub Copilot, Cursor, and Cline are being used, measuring productivity gains and code quality improvements while surfacing coaching opportunities.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue) ![Prisma](https://img.shields.io/badge/Prisma-5.10-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## The Problem

Organizations investing in AI coding assistants often lack visibility into actual adoption rates and productivity outcomes. Engineering leaders need data-driven insights to:

- Understand which teams are effectively using AI tools
- Measure the impact on code quality and delivery speed
- Identify teams that could benefit from additional enablement
- Generate compliance-ready reports for stakeholders

AgentFlow bridges this gap by aggregating telemetry from development tools and presenting actionable metrics through an intuitive dashboard.

## Features

### Adoption Dashboard
Real-time visualization of AI tool usage across teams with stacked area charts showing tool breakdown (Copilot, Cursor, Cline) over time.

### Productivity Metrics
Key performance indicators including acceptance rates, time-to-merge, code churn, and suggestions accepted—aggregated from Git commit metadata.

### Quality Gate Integration
Track how AI-assisted code performs against quality baselines: test coverage, linting pass rates, and security scan results with pass/warning/fail indicators.

### Coaching Signals
Automated alerts that surface opportunities for team enablement—low adoption rates, high rejection percentages, or underutilized features—with actionable recommendations.

### Report Export
Generate CSV and PDF reports with configurable metrics, date ranges, and team selection for compliance and stakeholder communication.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router for server components and API routes |
| **TypeScript** | Type safety and improved developer experience |
| **PostgreSQL** | Relational database for structured metrics data |
| **Prisma** | Type-safe ORM with migration support |
| **Recharts** | Composable charting library for data visualization |
| **Tailwind CSS** | Utility-first styling with consistent design system |
| **shadcn/ui** | Accessible component primitives built on Radix UI |
| **NextAuth.js** | Authentication with multiple provider support |

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/agentflow.git
cd agentflow
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database connection and auth secrets:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/agentflow"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

4. Initialize the database:
```bash
npx prisma generate
npx prisma db push
```

5. (Optional) Seed with sample data:
```bash
npx prisma db seed
```

6. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/  # NextAuth.js endpoints
│   │   ├── metrics/             # Metrics aggregation API
│   │   ├── reports/             # Report generation (CSV/PDF)
│   │   └── teams/               # Team CRUD operations
│   ├── auth/signin/             # Custom sign-in page
│   ├── reports/                 # Reports configuration UI
│   ├── teams/                   # Team listing and details
│   ├── layout.tsx               # Root layout with sidebar
│   └── page.tsx                 # Main dashboard
├── components/
│   ├── dashboard/
│   │   ├── AdoptionChart.tsx    # Stacked area chart
│   │   ├── CoachingAlerts.tsx   # Alert cards with recommendations
│   │   ├── MetricsCard.tsx      # KPI display cards
│   │   └── TeamTable.tsx        # Team performance table
│   ├── layout/
│   │   ├── Header.tsx           # Top navigation
│   │   └── Sidebar.tsx          # Side navigation
│   ├── reports/
│   │   ├── DateRangePicker.tsx  # Date selection
│   │   ├── MetricSelector.tsx   # Metric checkboxes
│   │   └── ReportPreview.tsx    # Live preview table
│   ├── shared/
│   │   ├── EmptyState.tsx       # Empty state placeholder
│   │   ├── ErrorBoundary.tsx    # Error handling
│   │   └── LoadingSpinner.tsx   # Loading indicator
│   ├── teams/
│   │   ├── MemberList.tsx       # Team member cards
│   │   ├── QualityGateStatus.tsx # Quality metrics display
│   │   └── ToolBreakdown.tsx    # Tool usage breakdown
│   └── ui/                      # shadcn/ui components
├── lib/
│   ├── auth.ts                  # NextAuth configuration
│   ├── db.ts                    # Prisma client singleton
│   └── utils.ts                 # Utility functions
├── prisma/
│   ├── schema.prisma            # Database schema
│   └── seed.ts                  # Sample data seeder
└── tests/
    ├── integration/             # End-to-end tests
    └── unit/                    # Component tests
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run test` | Run test suite |
| `npm run lint` | Run ESLint |

## API Endpoints

### `GET /api/metrics`
Retrieve aggregated metrics with optional filtering by team and date range.

### `GET /api/teams`
List all teams with summary metrics.

### `GET /api/teams/[id]`
Get detailed metrics for a specific team.

### `POST /api/reports`
Generate a report in CSV or PDF format with specified parameters.

## Database Schema

The data model supports multi-team organizations with time-series metrics:

- **Team**: Engineering teams with member relationships
- **User**: Individual contributors linked to teams
- **Metric**: Daily telemetry data per team and tool type
- **QualityGate**: Code quality snapshots (coverage, linting, security)
- **CoachingSignal**: Automated alerts with recommendations

## Testing

Run the test suite with:
```bash
npm run test
```

Tests cover:
- Unit tests for all components
- API route handlers
- Database schema validation
- Integration tests for user flows

## License

MIT
