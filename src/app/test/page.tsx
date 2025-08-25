'use client'

import { PostCard } from '@/components/blog/PostCard'
import { VideoCard } from '@/components/video/VideoCard'

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Component Test</h1>
        
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Post Card</h2>
          <PostCard 
            id="1"
            title="Sample Blog Post"
            excerpt="This is a sample blog post excerpt to test the component rendering. It should display properly with all the required elements."
            author="John Doe"
            date="2023-05-15"
            viewCount={125}
            likeCount={24}
            thumbnailUrl="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=200&fit=crop"
          />
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Video Card</h2>
          <VideoCard 
            id="1"
            title="Sample Video Title"
            description="This is a sample video description to test the component rendering. It should display properly with all the required elements including duration."
            author="Jane Smith"
            date="2023-05-15"
            viewCount={342}
            likeCount={42}
            thumbnailUrl="https://images.unsplash.com/photo-1574717024453-200000000000?w=400&h=200&fit=crop"
            duration="12:34"
          />
        </div>
      </div>
    </div>
  )
}