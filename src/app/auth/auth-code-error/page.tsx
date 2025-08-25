'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AuthCodeErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">Authentication Error</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          There was an issue during the authentication process. This might be due to a misconfiguration or a temporary problem.
        </p>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Please ensure your Supabase and Google OAuth settings are correct, especially the redirect URLs.
        </p>
        <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
          <Link href="/signin">Try Signing In Again</Link>
        </Button>
      </div>
    </div>
  );
}
