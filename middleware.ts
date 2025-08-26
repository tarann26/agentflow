export { default } from 'next-auth/middleware';

export const config = {
  matcher: [
    // Match all routes except public ones
    // Exclude api/auth, _next/static, _next/image, favicon.ico
    '/((?!api/auth|_next/static|_next/image|favicon.ico).*)',
  ],
};
