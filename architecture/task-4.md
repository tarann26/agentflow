# Task 4: shadcn/ui Base Components

## System Overview

This task establishes the reusable UI component library for AgentFlow using shadcn/ui patterns. These components (Card, Button, Table, Badge, etc.) follow a consistent design language and are used throughout the dashboard. They are unstyled by default but themed through Tailwind CSS, providing flexibility while maintaining visual consistency across the application.

## Files to Implement

### components/ui/button.tsx

**Responsibilities:**
- Provide a versatile button component with multiple variants
- Support different sizes (sm, default, lg)
- Support variant styles (default, destructive, outline, secondary, ghost, link)
- Handle disabled state styling
- Forward refs for DOM access

**Public Interface:**
```typescript
import { type VariantProps } from 'class-variance-authority';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const buttonVariants: (props?: {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}) => string;

export const Button: React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
>;
```

**Dependencies:**
- cn() from @/lib/utils
- class-variance-authority
- @radix-ui/react-slot (for asChild pattern)

**Example Usage:**
```tsx
import { Button } from '@/components/ui/button';

<Button variant="default">Primary Action</Button>
<Button variant="outline" size="sm">Secondary</Button>
<Button variant="ghost" disabled>Disabled</Button>
```

### components/ui/card.tsx

**Responsibilities:**
- Provide Card container component with header, content, and footer sections
- Support flexible composition of card parts
- Apply consistent border, shadow, and spacing styles

**Public Interface:**
```typescript
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card: React.ForwardRefExoticComponent<CardProps>;
export const CardHeader: React.ForwardRefExoticComponent<CardProps>;
export const CardTitle: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLHeadingElement>
>;
export const CardDescription: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLParagraphElement>
>;
export const CardContent: React.ForwardRefExoticComponent<CardProps>;
export const CardFooter: React.ForwardRefExoticComponent<CardProps>;
```

**Dependencies:**
- cn() from @/lib/utils

**Example Usage:**
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Metrics Overview</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Dashboard content here</p>
  </CardContent>
</Card>
```

### components/ui/table.tsx

**Responsibilities:**
- Provide semantic table components (Table, TableHeader, TableBody, TableRow, TableHead, TableCell)
- Apply consistent styling for data tables
- Support responsive overflow handling

**Public Interface:**
```typescript
export const Table: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLTableElement>
>;
export const TableHeader: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLTableSectionElement>
>;
export const TableBody: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLTableSectionElement>
>;
export const TableFooter: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLTableSectionElement>
>;
export const TableRow: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLTableRowElement>
>;
export const TableHead: React.ForwardRefExoticComponent<
  React.ThHTMLAttributes<HTMLTableCellElement>
>;
export const TableCell: React.ForwardRefExoticComponent<
  React.TdHTMLAttributes<HTMLTableCellElement>
>;
export const TableCaption: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLTableCaptionElement>
>;
```

**Dependencies:**
- cn() from @/lib/utils

**Example Usage:**
```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Team</TableHead>
      <TableHead>Adoption Rate</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Frontend Team</TableCell>
      <TableCell>85%</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### components/ui/badge.tsx

**Responsibilities:**
- Provide status indicator badges
- Support variant styles (default, secondary, destructive, outline)
- Use for displaying status, tags, or counts

**Public Interface:**
```typescript
import { type VariantProps } from 'class-variance-authority';

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export const badgeVariants: (props?: {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
}) => string;

export const Badge: React.FC<BadgeProps>;
```

**Dependencies:**
- cn() from @/lib/utils
- class-variance-authority

**Example Usage:**
```tsx
import { Badge } from '@/components/ui/badge';

<Badge>Active</Badge>
<Badge variant="destructive">Critical</Badge>
<Badge variant="secondary">Pending</Badge>
```

### components/ui/alert.tsx

**Responsibilities:**
- Display important messages and notifications
- Support variant styles (default, destructive)
- Include title and description components

**Public Interface:**
```typescript
import { type VariantProps } from 'class-variance-authority';

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export const Alert: React.ForwardRefExoticComponent<AlertProps>;
export const AlertTitle: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLHeadingElement>
>;
export const AlertDescription: React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLParagraphElement>
>;
```

**Dependencies:**
- cn() from @/lib/utils
- class-variance-authority

**Example Usage:**
```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

<Alert variant="destructive">
  <AlertTitle>Low Adoption Alert</AlertTitle>
  <AlertDescription>Team has below 50% adoption rate</AlertDescription>
</Alert>
```

### components/ui/select.tsx

**Responsibilities:**
- Provide accessible dropdown select component
- Support placeholder text
- Handle keyboard navigation

**Public Interface:**
```typescript
export const Select: React.FC<React.ComponentProps<typeof SelectPrimitive.Root>>;
export const SelectTrigger: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>;
export const SelectValue: React.FC<
  React.ComponentProps<typeof SelectPrimitive.Value>
>;
export const SelectContent: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>;
export const SelectItem: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>;
```

**Dependencies:**
- cn() from @/lib/utils
- @radix-ui/react-select

**Example Usage:**
```tsx
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select team" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="frontend">Frontend Team</SelectItem>
    <SelectItem value="backend">Backend Team</SelectItem>
  </SelectContent>
</Select>
```

## Dependency Contracts (Read-Only)

### From Task 1: package.json

```json
{
  "dependencies": {
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  }
}
```

### From Task 2: lib/utils.ts

```typescript
export function cn(...inputs: ClassValue[]): string;
```

## Test Expectations

Tests should verify:
- Button renders with correct text content
- Button applies correct variant classes (default, outline, ghost, etc.)
- Button applies correct size classes
- Button forwards ref to underlying element
- Card renders children correctly
- CardTitle and CardDescription render appropriate HTML elements
- Table renders semantic HTML structure
- TableHead cells use th elements
- TableCell cells use td elements
- Badge renders with correct variant styling
- Alert renders title and description
- Select opens dropdown on trigger click
- All components accept and merge custom className props
