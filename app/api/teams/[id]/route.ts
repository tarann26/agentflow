import { NextResponse } from 'next/server';

// Response types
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

// Mock team details data
const mockTeamDetails: Record<string, TeamDetailResponse> = {
  'team-1': {
    id: 'team-1',
    name: 'Platform Engineering',
    description: 'Core platform infrastructure team',
    createdAt: '2023-01-15T00:00:00.000Z',
    members: [
      {
        id: 'user-1',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        metrics: {
          acceptanceRate: 0.78,
          suggestionsAccepted: 245,
        },
      },
      {
        id: 'user-2',
        name: 'Bob Smith',
        email: 'bob@example.com',
        metrics: {
          acceptanceRate: 0.72,
          suggestionsAccepted: 198,
        },
      },
      {
        id: 'user-3',
        name: 'Carol White',
        email: 'carol@example.com',
        metrics: {
          acceptanceRate: 0.68,
          suggestionsAccepted: 167,
        },
      },
    ],
    metrics: {
      current: {
        adoptionRate: 0.85,
        acceptanceRate: 0.72,
        averageTimeToMerge: 3.5,
        qualityScore: 0.88,
      },
      history: [
        { date: '2024-01-01', adoptionRate: 0.78, acceptanceRate: 0.65 },
        { date: '2024-01-08', adoptionRate: 0.80, acceptanceRate: 0.68 },
        { date: '2024-01-15', adoptionRate: 0.82, acceptanceRate: 0.70 },
        { date: '2024-01-22', adoptionRate: 0.84, acceptanceRate: 0.71 },
        { date: '2024-01-29', adoptionRate: 0.85, acceptanceRate: 0.72 },
      ],
    },
    qualityGates: {
      testCoverage: 0.85,
      lintingPassRate: 0.98,
      securityScore: 0.92,
    },
    coachingSignals: [
      {
        id: 'signal-1',
        type: 'adoption',
        severity: 'info',
        message: 'Team adoption rate is above average',
        recommendation: 'Continue current practices and share learnings with other teams',
        resolved: false,
      },
      {
        id: 'signal-2',
        type: 'quality',
        severity: 'warning',
        message: 'Test coverage could be improved',
        recommendation: 'Consider adding more unit tests to critical paths',
        resolved: false,
      },
    ],
  },
  'team-2': {
    id: 'team-2',
    name: 'Frontend Development',
    description: 'User interface and experience team',
    createdAt: '2023-02-20T00:00:00.000Z',
    members: [
      {
        id: 'user-4',
        name: 'David Chen',
        email: 'david@example.com',
        metrics: {
          acceptanceRate: 0.82,
          suggestionsAccepted: 312,
        },
      },
      {
        id: 'user-5',
        name: 'Emma Davis',
        email: 'emma@example.com',
        metrics: {
          acceptanceRate: 0.75,
          suggestionsAccepted: 289,
        },
      },
    ],
    metrics: {
      current: {
        adoptionRate: 0.92,
        acceptanceRate: 0.78,
        averageTimeToMerge: 2.8,
        qualityScore: 0.85,
      },
      history: [
        { date: '2024-01-01', adoptionRate: 0.88, acceptanceRate: 0.72 },
        { date: '2024-01-08', adoptionRate: 0.89, acceptanceRate: 0.74 },
        { date: '2024-01-15', adoptionRate: 0.90, acceptanceRate: 0.75 },
        { date: '2024-01-22', adoptionRate: 0.91, acceptanceRate: 0.77 },
        { date: '2024-01-29', adoptionRate: 0.92, acceptanceRate: 0.78 },
      ],
    },
    qualityGates: {
      testCoverage: 0.78,
      lintingPassRate: 0.95,
      securityScore: 0.88,
    },
    coachingSignals: [
      {
        id: 'signal-3',
        type: 'efficiency',
        severity: 'info',
        message: 'Fast time to merge indicates good collaboration',
        recommendation: 'Document review process for other teams',
        resolved: false,
      },
    ],
  },
};

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
): Promise<Response> {
  try {
    const teamId = params.id;

    const teamDetail = mockTeamDetails[teamId];

    if (!teamDetail) {
      return NextResponse.json(
        { error: 'Team not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(teamDetail, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error fetching team details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch team details' },
      { status: 500 }
    );
  }
}
