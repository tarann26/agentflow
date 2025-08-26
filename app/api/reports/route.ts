import { NextResponse } from 'next/server';

export interface ReportRequest {
  format: 'csv' | 'pdf';
  dateRange: {
    start: string;
    end: string;
  };
  teamIds?: string[];
  metrics: Array<
    | 'adoptionRate'
    | 'acceptanceRate'
    | 'timeToMerge'
    | 'codeChurn'
    | 'testCoverage'
    | 'lintingPassRate'
    | 'securityScore'
  >;
  includeCoachingSignals?: boolean;
}

export interface ReportMetadata {
  generatedAt: string;
  generatedBy: string;
  dateRange: {
    start: string;
    end: string;
  };
  teamsIncluded: number;
  recordCount: number;
}

interface TeamMetrics {
  teamId: string;
  teamName: string;
  adoptionRate: number;
  acceptanceRate: number;
  timeToMerge: number;
  codeChurn: number;
  testCoverage: number;
  lintingPassRate: number;
  securityScore: number;
}

function generateMockData(request: ReportRequest): TeamMetrics[] {
  const allTeams: TeamMetrics[] = [
    {
      teamId: 'team-1',
      teamName: 'Frontend',
      adoptionRate: 85,
      acceptanceRate: 72,
      timeToMerge: 4.5,
      codeChurn: 12,
      testCoverage: 78,
      lintingPassRate: 95,
      securityScore: 88,
    },
    {
      teamId: 'team-2',
      teamName: 'Backend',
      adoptionRate: 62,
      acceptanceRate: 68,
      timeToMerge: 6.2,
      codeChurn: 18,
      testCoverage: 82,
      lintingPassRate: 91,
      securityScore: 92,
    },
    {
      teamId: 'team-3',
      teamName: 'DevOps',
      adoptionRate: 45,
      acceptanceRate: 55,
      timeToMerge: 3.1,
      codeChurn: 8,
      testCoverage: 65,
      lintingPassRate: 88,
      securityScore: 95,
    },
    {
      teamId: 'team-4',
      teamName: 'Mobile',
      adoptionRate: 78,
      acceptanceRate: 81,
      timeToMerge: 5.8,
      codeChurn: 15,
      testCoverage: 71,
      lintingPassRate: 93,
      securityScore: 85,
    },
  ];

  if (request.teamIds && request.teamIds.length > 0) {
    return allTeams.filter((team) => request.teamIds!.includes(team.teamId));
  }

  return allTeams;
}

function getMetricLabel(metric: string): string {
  const labels: Record<string, string> = {
    adoptionRate: 'Adoption Rate (%)',
    acceptanceRate: 'Acceptance Rate (%)',
    timeToMerge: 'Time to Merge (hrs)',
    codeChurn: 'Code Churn (%)',
    testCoverage: 'Test Coverage (%)',
    lintingPassRate: 'Linting Pass Rate (%)',
    securityScore: 'Security Score',
  };
  return labels[metric] || metric;
}

function generateCSV(request: ReportRequest, data: TeamMetrics[], metadata: ReportMetadata): string {
  const lines: string[] = [];

  // Add metadata as comments
  lines.push(`# AgentFlow Report`);
  lines.push(`# Generated: ${metadata.generatedAt}`);
  lines.push(`# Date Range: ${metadata.dateRange.start} to ${metadata.dateRange.end}`);
  lines.push(`# Teams Included: ${metadata.teamsIncluded}`);
  lines.push(`# Records: ${metadata.recordCount}`);
  lines.push('');

  // Headers
  const headers = ['Team', ...request.metrics.map(getMetricLabel)];
  lines.push(headers.join(','));

  // Data rows
  for (const team of data) {
    const row = [
      team.teamName,
      ...request.metrics.map((metric) => {
        const value = team[metric as keyof TeamMetrics];
        return typeof value === 'number' ? value.toString() : value;
      }),
    ];
    lines.push(row.join(','));
  }

  return lines.join('\n');
}

function generatePDFContent(
  request: ReportRequest,
  data: TeamMetrics[],
  metadata: ReportMetadata
): string {
  // Generate a simple HTML document that could be converted to PDF
  // In a real implementation, this would use a PDF library like puppeteer or pdfkit
  const html = `
<!DOCTYPE html>
<html>
<head>
  <title>AgentFlow Report</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; }
    h1 { color: #333; }
    .metadata { color: #666; margin-bottom: 20px; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background-color: #f4f4f4; }
  </style>
</head>
<body>
  <h1>AgentFlow Report</h1>
  <div class="metadata">
    <p>Generated: ${metadata.generatedAt}</p>
    <p>Date Range: ${metadata.dateRange.start} to ${metadata.dateRange.end}</p>
    <p>Teams Included: ${metadata.teamsIncluded}</p>
  </div>
  <table>
    <thead>
      <tr>
        <th>Team</th>
        ${request.metrics.map((m) => `<th>${getMetricLabel(m)}</th>`).join('')}
      </tr>
    </thead>
    <tbody>
      ${data
        .map(
          (team) => `
        <tr>
          <td>${team.teamName}</td>
          ${request.metrics
            .map((metric) => `<td>${team[metric as keyof TeamMetrics]}</td>`)
            .join('')}
        </tr>
      `
        )
        .join('')}
    </tbody>
  </table>
</body>
</html>
  `.trim();

  // For simplicity, we'll return the HTML content as a PDF-like response
  // In production, this would be rendered to actual PDF bytes
  return html;
}

function validateRequest(body: unknown): { valid: boolean; error?: string } {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid request body' };
  }

  const request = body as Record<string, unknown>;

  if (!request.format || !['csv', 'pdf'].includes(request.format as string)) {
    return { valid: false, error: 'Invalid format. Must be "csv" or "pdf"' };
  }

  if (
    !request.dateRange ||
    typeof request.dateRange !== 'object' ||
    !(request.dateRange as Record<string, unknown>).start ||
    !(request.dateRange as Record<string, unknown>).end
  ) {
    return { valid: false, error: 'Invalid dateRange. Must include start and end dates' };
  }

  if (!request.metrics || !Array.isArray(request.metrics) || request.metrics.length === 0) {
    return { valid: false, error: 'Invalid metrics. Must be a non-empty array' };
  }

  const validMetrics = [
    'adoptionRate',
    'acceptanceRate',
    'timeToMerge',
    'codeChurn',
    'testCoverage',
    'lintingPassRate',
    'securityScore',
  ];

  for (const metric of request.metrics) {
    if (!validMetrics.includes(metric as string)) {
      return { valid: false, error: `Invalid metric: ${metric}` };
    }
  }

  return { valid: true };
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = await request.json();

    const validation = validateRequest(body);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const reportRequest = body as ReportRequest;
    const data = generateMockData(reportRequest);

    const metadata: ReportMetadata = {
      generatedAt: new Date().toISOString(),
      generatedBy: 'system',
      dateRange: reportRequest.dateRange,
      teamsIncluded: data.length,
      recordCount: data.length,
    };

    const timestamp = new Date().toISOString().split('T')[0];

    if (reportRequest.format === 'csv') {
      const csvContent = generateCSV(reportRequest, data, metadata);

      return new Response(csvContent, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="agentflow-report-${timestamp}.csv"`,
        },
      });
    } else {
      // PDF format
      const pdfContent = generatePDFContent(reportRequest, data, metadata);

      return new Response(pdfContent, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="agentflow-report-${timestamp}.pdf"`,
        },
      });
    }
  } catch (error) {
    console.error('Report generation error:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
