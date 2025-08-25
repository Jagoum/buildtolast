'use client'

import { Background } from '@/components/layout/Background';
import Link from 'next/link';

export default function PostsPage() {
  return (
    <Background type="study">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">All Blog Posts</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
          Browse all the amazing content shared by our authors.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder for actual post cards */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Sample Post Title 1</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">A short excerpt from the first sample post.</p>
            <Link href="/posts/123" className="text-blue-600 hover:underline">Read More</Link>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Sample Post Title 2</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">A short excerpt from the second sample post.</p>
            <Link href="/posts/456" className="text-blue-600 hover:underline">Read More</Link>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Sample Post Title 3</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">A short excerpt from the third sample post.</p>
            <Link href="/posts/789" className="text-blue-600 hover:underline">Read More</Link>
          </div>
        </div>
      </div>
    </Background>
  );
}
