'use client'

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import Link from 'next/link';
import { Background } from '@/components/layout/Background';

export default function AuthorDashboardPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner />
      </div>
    );
  }

  if (!user || user.user_metadata?.role !== 'author') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-md">
          <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            You need to be an author to view this dashboard.
          </p>
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Background type="study">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Author Dashboard</h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            Welcome, {user.email}! As an author, you can manage your posts and create new content.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/create-post">Create New Post</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard/my-posts">Manage My Posts</Link>
            </Button>
          </div>
        </div>
      </div>
    </Background>
  );
}