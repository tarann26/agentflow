import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Task 1: Project Setup and Dependencies', () => {
  const rootDir = path.resolve(__dirname, '../..');

  describe('package.json', () => {
    it('should contain all required production dependencies', () => {
      const packageJsonPath = path.join(rootDir, 'package.json');
      expect(fs.existsSync(packageJsonPath)).toBe(true);

      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

      // Required dependencies
      expect(packageJson.dependencies).toBeDefined();
      expect(packageJson.dependencies['next']).toBeDefined();
      expect(packageJson.dependencies['react']).toBeDefined();
      expect(packageJson.dependencies['react-dom']).toBeDefined();
      expect(packageJson.dependencies['@prisma/client']).toBeDefined();
      expect(packageJson.dependencies['next-auth']).toBeDefined();
      expect(packageJson.dependencies['recharts']).toBeDefined();
      expect(packageJson.dependencies['tailwindcss']).toBeDefined();
      expect(packageJson.dependencies['class-variance-authority']).toBeDefined();
      expect(packageJson.dependencies['clsx']).toBeDefined();
      expect(packageJson.dependencies['tailwind-merge']).toBeDefined();
      expect(packageJson.dependencies['lucide-react']).toBeDefined();
    });

    it('should contain all required dev dependencies', () => {
      const packageJsonPath = path.join(rootDir, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

      expect(packageJson.devDependencies).toBeDefined();
      expect(packageJson.devDependencies['typescript']).toBeDefined();
      expect(packageJson.devDependencies['@types/node']).toBeDefined();
      expect(packageJson.devDependencies['@types/react']).toBeDefined();
      expect(packageJson.devDependencies['prisma']).toBeDefined();
    });

    it('should have npm scripts for dev, build, start, and test', () => {
      const packageJsonPath = path.join(rootDir, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

      expect(packageJson.scripts).toBeDefined();
      expect(packageJson.scripts['dev']).toBeDefined();
      expect(packageJson.scripts['build']).toBeDefined();
      expect(packageJson.scripts['start']).toBeDefined();
      expect(packageJson.scripts['test']).toBeDefined();
    });
  });

  describe('tailwind.config.ts', () => {
    it('should exist and export valid configuration', async () => {
      const tailwindConfigPath = path.join(rootDir, 'tailwind.config.ts');
      expect(fs.existsSync(tailwindConfigPath)).toBe(true);

      const content = fs.readFileSync(tailwindConfigPath, 'utf-8');
      // Check for essential Tailwind config elements
      expect(content).toContain('content');
      expect(content).toContain('theme');
      expect(content).toContain('plugins');
    });
  });

  describe('tsconfig.json', () => {
    it('should have strict mode enabled', () => {
      const tsconfigPath = path.join(rootDir, 'tsconfig.json');
      expect(fs.existsSync(tsconfigPath)).toBe(true);

      const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf-8'));
      expect(tsconfig.compilerOptions).toBeDefined();
      expect(tsconfig.compilerOptions.strict).toBe(true);
    });

    it('should have path alias for @/ imports', () => {
      const tsconfigPath = path.join(rootDir, 'tsconfig.json');
      const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf-8'));

      expect(tsconfig.compilerOptions.paths).toBeDefined();
      expect(tsconfig.compilerOptions.paths['@/*']).toBeDefined();
    });
  });

  describe('.env.example', () => {
    it('should contain required environment variables', () => {
      const envExamplePath = path.join(rootDir, '.env.example');
      expect(fs.existsSync(envExamplePath)).toBe(true);

      const content = fs.readFileSync(envExamplePath, 'utf-8');
      expect(content).toContain('DATABASE_URL');
      expect(content).toContain('NEXTAUTH_SECRET');
      expect(content).toContain('NEXTAUTH_URL');
    });
  });

  describe('postcss.config.mjs', () => {
    it('should exist and configure tailwindcss', () => {
      const postcssConfigPath = path.join(rootDir, 'postcss.config.mjs');
      expect(fs.existsSync(postcssConfigPath)).toBe(true);

      const content = fs.readFileSync(postcssConfigPath, 'utf-8');
      expect(content).toContain('tailwindcss');
    });
  });

  describe('app/globals.css', () => {
    it('should import Tailwind directives', () => {
      const globalsPath = path.join(rootDir, 'app/globals.css');
      expect(fs.existsSync(globalsPath)).toBe(true);

      const content = fs.readFileSync(globalsPath, 'utf-8');
      expect(content).toContain('@tailwind base');
      expect(content).toContain('@tailwind components');
      expect(content).toContain('@tailwind utilities');
    });
  });

  describe('next.config.mjs', () => {
    it('should exist', () => {
      const nextConfigPath = path.join(rootDir, 'next.config.mjs');
      expect(fs.existsSync(nextConfigPath)).toBe(true);
    });
  });

  describe('vitest.config.ts', () => {
    it('should exist and configure jsdom environment', () => {
      const vitestConfigPath = path.join(rootDir, 'vitest.config.ts');
      expect(fs.existsSync(vitestConfigPath)).toBe(true);

      const content = fs.readFileSync(vitestConfigPath, 'utf-8');
      expect(content).toContain('jsdom');
    });
  });
});
