# Task 9: Authentication with NextAuth

## System Overview

This task implements authentication for AgentFlow using NextAuth.js. It protects dashboard routes from unauthenticated access, provides login/logout functionality, and integrates user session information throughout the application. The auth configuration supports multiple providers (starting with credentials/demo mode for development, with structure for OAuth providers). This ensures that metrics and reports are only accessible to authorized users.

## Files to Implement

### app/api/auth/[...nextauth]/route.ts

**Responsibilities:**
- Configure NextAuth.js route handlers
- Export GET and POST handlers for auth endpoints

**Public Interface:**
```typescript
import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

**Dependencies:**
- authOptions from @/lib/auth
- next-auth

**Example Usage:**
```typescript
// Automatically handles:
// GET/POST /api/auth/signin
// GET/POST /api/auth/signout
// GET /api/auth/session
// etc.
```

### lib/auth.ts

**Responsibilities:**
- Define NextAuth configuration options
- Configure authentication providers (Credentials for dev, GitHub optional)
- Define session and JWT callbacks
- Set up user lookup from database
- Configure pages for custom sign-in UI

**Public Interface:**
```typescript
import { NextAuthOptions } from 'next-auth';

export const authOptions: NextAuthOptions;

// Session type extension
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string | null;
      teamId: string | null;
    };
  }
}
```

**Dependencies:**
- next-auth
- next-auth/providers/credentials
- next-auth/providers/github (optional)
- prisma from @/lib/db

**Example Usage:**
```typescript
import { authOptions } from '@/lib/auth';
import { getServerSession } from 'next-auth';

const session = await getServerSession(authOptions);
if (session) {
  console.log('User:', session.user.email);
}
```

### middleware.ts

**Responsibilities:**
- Protect routes that require authentication
- Redirect unauthenticated users to sign-in page
- Allow public access to auth routes and static assets

**Public Interface:**
```typescript
export { default } from 'next-auth/middleware';

export const config = {
  matcher: [
    // Match all routes except public ones
    '/((?!api/auth|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

**Dependencies:**
- next-auth/middleware

**Example Usage:**
```typescript
// Middleware runs automatically for matched routes
// No direct usage required
```

### app/auth/signin/page.tsx

**Responsibilities:**
- Custom sign-in page UI
- Display available auth providers
- Show error messages for failed sign-in attempts
- Match AgentFlow visual design

**Public Interface:**
```typescript
export default function SignInPage(): JSX.Element;
```

**Dependencies:**
- signIn from next-auth/react
- Card components from @/components/ui/card
- Button from @/components/ui/button
- lucide-react icons

**Example Usage:**
```tsx
// This is a Next.js page - accessed at /auth/signin
// Or when redirected by middleware
```

### components/auth/UserNav.tsx

**Responsibilities:**
- Display current user avatar and name in header
- Provide dropdown with user options
- Include sign-out functionality
- Show loading state while session loads

**Public Interface:**
```typescript
export interface UserNavProps {
  className?: string;
}

export function UserNav(props: UserNavProps): JSX.Element;
```

**Dependencies:**
- useSession, signOut from next-auth/react
- cn() from @/lib/utils
- Button from @/components/ui/button
- lucide-react icons (User, LogOut, Settings)

**Example Usage:**
```tsx
import { UserNav } from '@/components/auth/UserNav';

<Header>
  <UserNav />
</Header>
```

### components/auth/AuthProvider.tsx

**Responsibilities:**
- Wrap application with NextAuth SessionProvider
- Enable useSession hook throughout the app

**Public Interface:**
```typescript
export interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider(props: AuthProviderProps): JSX.Element;
```

**Dependencies:**
- SessionProvider from next-auth/react

**Example Usage:**
```tsx
import { AuthProvider } from '@/components/auth/AuthProvider';

// In app/layout.tsx
<AuthProvider>
  {children}
</AuthProvider>
```

## Dependency Contracts (Read-Only)

### From Task 1: .env.example

```env
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
GITHUB_ID=""
GITHUB_SECRET=""
```

### From Task 2: lib/db.ts

```typescript
export const prisma: PrismaClient;
```

### From Task 2: prisma/schema.prisma

```prisma
model User {
  id          String   @id @default(cuid())
  email       String   @unique
  name        String?
  teamId      String?
  team        Team?    @relation(fields: [teamId], references: [id])
}
```

### From Task 3: components/layout/Header.tsx

```typescript
export function Header(props: HeaderProps): JSX.Element;
// Will integrate UserNav component
```

### From Task 4: components/ui/* (Card, Button)

```typescript
// All UI components available
```

## Test Expectations

Tests should verify:
- authOptions configures at least one provider
- authOptions includes proper callbacks for session
- middleware redirects unauthenticated users to /auth/signin
- middleware allows access to /api/auth/* routes
- SignInPage renders provider buttons
- SignInPage displays error message when sign-in fails
- SignInPage redirects to dashboard on successful sign-in
- UserNav displays user name when authenticated
- UserNav shows sign-out option
- UserNav calls signOut when sign-out clicked
- UserNav shows loading state while session loads
- AuthProvider renders children correctly
- Protected API routes return 401 without session
- Protected API routes return data with valid session
