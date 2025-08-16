import { describe, it, expect, vi } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Task 2: Database Schema and Prisma Setup', () => {
  const rootDir = path.resolve(__dirname, '../..');

  describe('prisma/schema.prisma', () => {
    it('should exist and define Team model', () => {
      const schemaPath = path.join(rootDir, 'prisma/schema.prisma');
      expect(fs.existsSync(schemaPath)).toBe(true);

      const content = fs.readFileSync(schemaPath, 'utf-8');
      expect(content).toContain('model Team');
      expect(content).toContain('id');
      expect(content).toContain('name');
    });

    it('should define User model with team relation', () => {
      const schemaPath = path.join(rootDir, 'prisma/schema.prisma');
      const content = fs.readFileSync(schemaPath, 'utf-8');

      expect(content).toContain('model User');
      expect(content).toContain('email');
      expect(content).toContain('teamId');
    });

    it('should define Metric model', () => {
      const schemaPath = path.join(rootDir, 'prisma/schema.prisma');
      const content = fs.readFileSync(schemaPath, 'utf-8');

      expect(content).toContain('model Metric');
      expect(content).toContain('acceptanceRate');
      expect(content).toContain('toolType');
    });

    it('should define QualityGate model', () => {
      const schemaPath = path.join(rootDir, 'prisma/schema.prisma');
      const content = fs.readFileSync(schemaPath, 'utf-8');

      expect(content).toContain('model QualityGate');
      expect(content).toContain('testCoverage');
      expect(content).toContain('lintingPassRate');
      expect(content).toContain('securityScore');
    });

    it('should define CoachingSignal model', () => {
      const schemaPath = path.join(rootDir, 'prisma/schema.prisma');
      const content = fs.readFileSync(schemaPath, 'utf-8');

      expect(content).toContain('model CoachingSignal');
      expect(content).toContain('severity');
      expect(content).toContain('recommendation');
    });

    it('should use PostgreSQL as the database provider', () => {
      const schemaPath = path.join(rootDir, 'prisma/schema.prisma');
      const content = fs.readFileSync(schemaPath, 'utf-8');

      expect(content).toContain('provider = "postgresql"');
    });
  });

  describe('lib/db.ts', () => {
    it('should export prisma client', async () => {
      const dbPath = path.join(rootDir, 'lib/db.ts');
      expect(fs.existsSync(dbPath)).toBe(true);

      const content = fs.readFileSync(dbPath, 'utf-8');
      expect(content).toContain('PrismaClient');
      expect(content).toContain('export');
    });

    it('should implement singleton pattern for development', () => {
      const dbPath = path.join(rootDir, 'lib/db.ts');
      const content = fs.readFileSync(dbPath, 'utf-8');

      // Check for global storage pattern
      expect(content).toContain('global');
    });
  });

  describe('lib/utils.ts', () => {
    it('should export cn function for class name merging', async () => {
      const utilsModule = await import('../../lib/utils');

      expect(utilsModule.cn).toBeDefined();
      expect(typeof utilsModule.cn).toBe('function');
    });

    it('should merge class names correctly with cn()', async () => {
      const { cn } = await import('../../lib/utils');

      // Basic merge
      const result = cn('base-class', 'additional-class');
      expect(result).toContain('base-class');
      expect(result).toContain('additional-class');
    });

    it('should handle conditional classes in cn()', async () => {
      const { cn } = await import('../../lib/utils');

      const result = cn('base', false && 'excluded', true && 'included');
      expect(result).toContain('base');
      expect(result).toContain('included');
      expect(result).not.toContain('excluded');
    });

    it('should resolve Tailwind conflicts in cn()', async () => {
      const { cn } = await import('../../lib/utils');

      // Later class should win for conflicting Tailwind utilities
      const result = cn('p-2', 'p-4');
      expect(result).toBe('p-4');
    });

    it('should export formatPercentage function', async () => {
      const utilsModule = await import('../../lib/utils');

      expect(utilsModule.formatPercentage).toBeDefined();
      expect(typeof utilsModule.formatPercentage).toBe('function');
    });

    it('should format percentage correctly', async () => {
      const { formatPercentage } = await import('../../lib/utils');

      expect(formatPercentage(0.756)).toBe('75.6%');
      expect(formatPercentage(1)).toBe('100%');
      expect(formatPercentage(0)).toBe('0%');
    });

    it('should export formatDate function', async () => {
      const utilsModule = await import('../../lib/utils');

      expect(utilsModule.formatDate).toBeDefined();
      expect(typeof utilsModule.formatDate).toBe('function');
    });

    it('should format date to readable string', async () => {
      const { formatDate } = await import('../../lib/utils');

      const result = formatDate(new Date('2024-01-15'));
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    });

    it('should export formatNumber function', async () => {
      const utilsModule = await import('../../lib/utils');

      expect(utilsModule.formatNumber).toBeDefined();
      expect(typeof utilsModule.formatNumber).toBe('function');
    });

    it('should format numbers with appropriate separators', async () => {
      const { formatNumber } = await import('../../lib/utils');

      const result = formatNumber(1234567);
      expect(typeof result).toBe('string');
      expect(result).toContain(',');
    });
  });
});
