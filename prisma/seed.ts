import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create teams
  const team1 = await prisma.team.create({
    data: {
      name: 'Frontend Team',
      description: 'Handles all frontend development',
    },
  });

  const team2 = await prisma.team.create({
    data: {
      name: 'Backend Team',
      description: 'Handles all backend development',
    },
  });

  const team3 = await prisma.team.create({
    data: {
      name: 'DevOps Team',
      description: 'Handles infrastructure and deployments',
    },
  });

  console.log('Created teams:', { team1, team2, team3 });

  // Create metrics for each team
  const now = new Date();
  const toolTypes = ['copilot', 'cursor', 'cline', 'other'];

  for (const team of [team1, team2, team3]) {
    for (let i = 0; i < 7; i++) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);

      const metric = await prisma.metric.create({
        data: {
          teamId: team.id,
          date,
          toolType: toolTypes[i % toolTypes.length],
          acceptanceRate: Math.random() * 0.5 + 0.5, // 50-100%
          suggestionsShown: Math.floor(Math.random() * 100) + 50,
          suggestionsAccepted: Math.floor(Math.random() * 50) + 25,
          timeToMerge: Math.random() * 24 + 1, // 1-25 hours
          codeChurn: Math.random() * 20, // 0-20%
        },
      });

      console.log('Created metric:', metric.id);
    }
  }

  // Create quality gates for each team
  for (const team of [team1, team2, team3]) {
    const qualityGate = await prisma.qualityGate.create({
      data: {
        teamId: team.id,
        date: now,
        testCoverage: Math.random() * 30 + 70, // 70-100%
        lintingPassRate: Math.random() * 10 + 90, // 90-100%
        securityScore: Math.random() * 20 + 80, // 80-100
      },
    });

    console.log('Created quality gate:', qualityGate.id);
  }

  // Create coaching signals
  const coachingSignal1 = await prisma.coachingSignal.create({
    data: {
      teamId: team1.id,
      type: 'low_adoption',
      severity: 'warning',
      message: 'AI tool adoption is below target',
      recommendation: 'Consider scheduling training sessions for the team',
    },
  });

  const coachingSignal2 = await prisma.coachingSignal.create({
    data: {
      teamId: team2.id,
      type: 'high_rejection',
      severity: 'info',
      message: 'High rejection rate on suggestions',
      recommendation: 'Review suggestion quality settings',
    },
  });

  console.log('Created coaching signals:', { coachingSignal1, coachingSignal2 });

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
