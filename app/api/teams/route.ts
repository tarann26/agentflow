import { NextResponse } from 'next/server';

// Response types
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

// Mock teams data
const mockTeams: TeamListResponse['teams'] = [
  {
    id: 'team-1',
    name: 'Platform Engineering',
    description: 'Core platform infrastructure team',
    memberCount: 12,
    metrics: {
      adoptionRate: 0.85,
      acceptanceRate: 0.72,
      averageTimeToMerge: 3.5,
      qualityScore: 0.88,
    },
    trend: 'up',
  },
  {
    id: 'team-2',
    name: 'Frontend Development',
    description: 'User interface and experience team',
    memberCount: 8,
    metrics: {
      adoptionRate: 0.92,
      acceptanceRate: 0.78,
      averageTimeToMerge: 2.8,
      qualityScore: 0.85,
    },
    trend: 'up',
  },
  {
    id: 'team-3',
    name: 'Backend Services',
    description: 'API and microservices team',
    memberCount: 10,
    metrics: {
      adoptionRate: 0.78,
      acceptanceRate: 0.68,
      averageTimeToMerge: 4.2,
      qualityScore: 0.82,
    },
    trend: 'stable',
  },
  {
    id: 'team-4',
    name: 'Data Engineering',
    description: 'Data pipelines and analytics',
    memberCount: 6,
    metrics: {
      adoptionRate: 0.65,
      acceptanceRate: 0.58,
      averageTimeToMerge: 5.1,
      qualityScore: 0.75,
    },
    trend: 'down',
  },
  {
    id: 'team-5',
    name: 'Mobile Development',
    description: 'iOS and Android applications',
    memberCount: 7,
    metrics: {
      adoptionRate: 0.88,
      acceptanceRate: 0.74,
      averageTimeToMerge: 3.2,
      qualityScore: 0.86,
    },
    trend: 'up',
  },
  {
    id: 'team-6',
    name: 'QA Automation',
    description: 'Test automation and quality assurance',
    memberCount: 5,
    metrics: {
      adoptionRate: 0.72,
      acceptanceRate: 0.65,
      averageTimeToMerge: 3.8,
      qualityScore: 0.91,
    },
    trend: 'stable',
  },
  {
    id: 'team-7',
    name: 'DevOps',
    description: 'Infrastructure and deployment',
    memberCount: 4,
    metrics: {
      adoptionRate: 0.80,
      acceptanceRate: 0.70,
      averageTimeToMerge: 2.5,
      qualityScore: 0.89,
    },
    trend: 'up',
  },
  {
    id: 'team-8',
    name: 'Security',
    description: 'Application and infrastructure security',
    memberCount: 3,
    metrics: {
      adoptionRate: 0.55,
      acceptanceRate: 0.52,
      averageTimeToMerge: 6.0,
      qualityScore: 0.94,
    },
    trend: 'stable',
  },
];

type SortField = 'name' | 'adoptionRate' | 'acceptanceRate' | 'qualityScore';
type SortOrder = 'asc' | 'desc';

function sortTeams(
  teams: TeamListResponse['teams'],
  sortBy: SortField,
  order: SortOrder
): TeamListResponse['teams'] {
  return [...teams].sort((a, b) => {
    let comparison = 0;

    if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else {
      const aValue = a.metrics[sortBy];
      const bValue = b.metrics[sortBy];
      comparison = aValue - bValue;
    }

    return order === 'desc' ? -comparison : comparison;
  });
}

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const sortBy = (searchParams.get('sortBy') as SortField) || 'name';
    const order = (searchParams.get('order') as SortOrder) || 'asc';

    // Sort teams
    const sortedTeams = sortTeams(mockTeams, sortBy, order);

    // Paginate
    const total = sortedTeams.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedTeams = sortedTeams.slice(startIndex, startIndex + limit);

    const response: TeamListResponse = {
      teams: paginatedTeams,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };

    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error fetching teams:', error);
    return NextResponse.json(
      { error: 'Failed to fetch teams' },
      { status: 500 }
    );
  }
}
