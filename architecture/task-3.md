# Task 3: Layout Components

## System Overview

This task creates the application shell that wraps all pages in AgentFlow. The Header component provides navigation and user context, while the Sidebar enables navigation between dashboard sections (Overview, Teams, Reports). The root layout integrates these components with global styles and providers, establishing the consistent visual structure users interact with throughout the application.

## Files to Implement

### components/layout/Header.tsx

**Responsibilities:**
- Display application logo/title "AgentFlow"
- Show current user information (placeholder for auth integration)
- Provide quick action buttons (refresh, settings)
- Responsive design for mobile and desktop

**Public Interface:**
```typescript
export interface HeaderProps {
  className?: string;
}

export function Header(props: HeaderProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- lucide-react icons

**Example Usage:**
```tsx
import { Header } from '@/components/layout/Header';

export default function Layout({ children }) {
  return (
    <div>
      <Header />
      {children}
    </div>
  );
}
```

### components/layout/Sidebar.tsx

**Responsibilities:**
- Display navigation links: Dashboard, Teams, Reports
- Highlight active route
- Collapsible on mobile devices
- Show navigation icons from lucide-react

**Public Interface:**
```typescript
export interface SidebarProps {
  className?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function Sidebar(props: SidebarProps): JSX.Element;
```

**Dependencies:**
- cn() from @/lib/utils
- next/link for navigation
- lucide-react icons (LayoutDashboard, Users, FileText)

**Example Usage:**
```tsx
import { Sidebar } from '@/components/layout/Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <main>{children}</main>
    </div>
  );
}
```

### app/layout.tsx

**Responsibilities:**
- Set up HTML document structure with proper metadata
- Import global CSS styles
- Integrate Header and Sidebar components
- Define the main content area layout
- Set up font configuration

**Public Interface:**
```typescript
export const metadata: Metadata = {
  title: 'AgentFlow - AI Coding Adoption Dashboard',
  description: 'Track and measure AI-assisted development across your engineering teams',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element;
```

**Dependencies:**
- Header from @/components/layout/Header
- Sidebar from @/components/layout/Sidebar
- globals.css from @/app/globals.css
- next/font for font optimization

**Example Usage:**
```tsx
// This is automatically used by Next.js for all pages
// Pages render inside the {children} slot
```

## Dependency Contracts (Read-Only)

### From Task 1: tailwind.config.ts

```typescript
// Tailwind CSS is configured and available for styling
```

### From Task 1: app/globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* CSS variables for theming are defined */
```

### From Task 2: lib/utils.ts (partial - cn function only)

```typescript
export function cn(...inputs: ClassValue[]): string;
```

## Test Expectations

Tests should verify:
- Header renders application title "AgentFlow"
- Header displays user placeholder or avatar area
- Sidebar renders all three navigation items (Dashboard, Teams, Reports)
- Sidebar navigation links have correct href attributes
- Active navigation item is visually distinguished
- Layout combines Header, Sidebar, and content area correctly
- Layout applies proper flex/grid structure for responsive design
- Components accept and apply className prop for customization
