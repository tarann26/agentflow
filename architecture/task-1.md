# Task 1: Project Setup and Dependencies

## System Overview

This task establishes the foundational project structure for AgentFlow, a Next.js 14 dashboard application. It initializes the project with TypeScript, configures Tailwind CSS for styling, and sets up the basic file structure that all subsequent tasks will build upon. This is the entry point—no other tasks can proceed without these configurations in place.

## Files to Implement

### package.json

**Responsibilities:**
- Define project name and version
- List all production dependencies (Next.js, React, Prisma client, NextAuth, Recharts, Tailwind, shadcn utilities, lucide-react)
- List all dev dependencies (TypeScript, types, Prisma CLI)
- Configure npm scripts for dev, build, start, lint

**Public Interface:**
```json
{
  "name": "agentflow",
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest",
    "test:ui": "vitest --ui"
  }
}
```

**Dependencies:**
- None (this is the root configuration)

**Example Usage:**
```bash
npm install
npm run dev
npm run test
```

### tailwind.config.ts

**Responsibilities:**
- Configure content paths for Tailwind JIT compilation
- Set up theme extensions for AgentFlow design system
- Configure plugins if needed

**Public Interface:**
```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
```

**Dependencies:**
- None

**Example Usage:**
```tsx
// In any component
<div className="bg-blue-500 text-white p-4">
  Styled with Tailwind
</div>
```

### tsconfig.json

**Responsibilities:**
- Configure TypeScript compiler options for Next.js
- Set up path aliases for clean imports
- Enable strict mode for type safety

**Public Interface:**
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

**Dependencies:**
- None

**Example Usage:**
```typescript
// Clean imports using path alias
import { Button } from '@/components/ui/button';
```

### .env.example

**Responsibilities:**
- Document all required environment variables
- Provide placeholder values for local development
- Guide developers on configuration

**Public Interface:**
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/agentflow"

# NextAuth
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Optional: OAuth Providers
GITHUB_ID=""
GITHUB_SECRET=""
```

**Dependencies:**
- None

**Example Usage:**
```bash
cp .env.example .env
# Edit .env with actual values
```

### postcss.config.mjs

**Responsibilities:**
- Configure PostCSS for Tailwind CSS processing
- Enable autoprefixer for cross-browser compatibility

**Public Interface:**
```javascript
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
```

**Dependencies:**
- None

### app/globals.css

**Responsibilities:**
- Import Tailwind base, components, and utilities
- Define CSS custom properties for theming
- Set up base styles for the application

**Public Interface:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* Additional CSS variables for shadcn/ui theming */
}
```

**Dependencies:**
- Tailwind CSS configured in tailwind.config.ts

### next.config.ts

**Responsibilities:**
- Configure Next.js build options
- Set up any required Next.js plugins or experimental features

**Public Interface:**
```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Configuration options
};

export default nextConfig;
```

**Dependencies:**
- None

### vitest.config.ts

**Responsibilities:**
- Configure Vitest for testing Next.js components
- Set up test environment and path aliases

**Public Interface:**
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
```

**Dependencies:**
- None

### tests/setup.ts

**Responsibilities:**
- Configure testing library and matchers
- Set up global test utilities

**Public Interface:**
```typescript
import '@testing-library/jest-dom';
```

**Dependencies:**
- None

## Dependency Contracts (Read-Only)

This task has no dependencies on other tasks. It is the foundation that all other tasks depend on.

## Test Expectations

Tests should verify:
- package.json contains all required dependencies
- TypeScript compilation succeeds with strict mode
- Tailwind CSS classes are processed correctly
- Environment variable template includes all required variables
- Next.js development server can start (integration test)
- Vitest can discover and run tests
