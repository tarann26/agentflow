'use client';

import React from 'react';
import { signIn } from 'next-auth/react';

export default function SignInPage(): JSX.Element {
  const handleSignIn = async () => {
    await signIn('credentials', {
      email: 'demo@example.com',
      password: 'demo',
      callbackUrl: '/',
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">AgentFlow</h1>
          <h2 className="mt-4 text-xl text-gray-600">Sign in to your account</h2>
        </div>
        <div className="mt-8">
          <button
            onClick={handleSignIn}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Sign in with Demo Account
          </button>
        </div>
      </div>
    </div>
  );
}
