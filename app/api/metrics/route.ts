import { NextResponse } from 'next/server';

// Response types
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

// Mock data for development
function generateMockMetrics(
  _startDate?: string,
  _endDate?: string,
  _teamId?: string,
  _toolType?: string
): MetricsResponse {
  // Generate trends for the last 30 days
  const trends: MetricsResponse['trends'] = [];
  const baseDate = new Date('2024-01-01');

  for (let i = 0; i < 30; i++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + i);
    trends.push({
      date: date.toISOString().split('T')[0],
      acceptanceRate: 0.65 + Math.random() * 0.2,
      suggestionsAccepted: Math.floor(50 + Math.random() * 100),
    });
  }

  // Tool breakdown data
  const byTool: MetricsResponse['byTool'] = [
    {
      toolType: 'copilot',
      acceptanceRate: 0.72,
      suggestionsShown: 1500,
      suggestionsAccepted: 1080,
    },
    {
      toolType: 'cursor',
      acceptanceRate: 0.68,
      suggestionsShown: 800,
      suggestionsAccepted: 544,
    },
    {
      toolType: 'cline',
      acceptanceRate: 0.65,
      suggestionsShown: 400,
      suggestionsAccepted: 260,
    },
    {
      toolType: 'other',
      acceptanceRate: 0.55,
      suggestionsShown: 200,
      suggestionsAccepted: 110,
    },
  ];

  // Calculate summary
  const totalShown = byTool.reduce((acc, t) => acc + t.suggestionsShown, 0);
  const totalAccepted = byTool.reduce((acc, t) => acc + t.suggestionsAccepted, 0);

  return {
    summary: {
      totalAcceptanceRate: totalShown > 0 ? totalAccepted / totalShown : 0,
      averageTimeToMerge: 4.2,
      totalSuggestionsShown: totalShown,
      totalSuggestionsAccepted: totalAccepted,
      codeChurnReduction: 0.18,
    },
    trends,
    byTool,
  };
}

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url);

    const startDate = searchParams.get('startDate') || undefined;
    const endDate = searchParams.get('endDate') || undefined;
    const teamId = searchParams.get('teamId') || undefined;
    const toolType = searchParams.get('toolType') || undefined;

    // Generate mock data with filters applied
    const metrics = generateMockMetrics(startDate, endDate, teamId, toolType);

    return NextResponse.json(metrics, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch metrics' },
      { status: 500 }
    );
  }
}
