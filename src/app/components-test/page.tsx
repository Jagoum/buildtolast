import { PostCard } from '@/components/blog/PostCard'
import { VideoCard } from '@/components/video/VideoCard'

export default function ComponentsTestPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">BuildToLast Components Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Post Card</h2>
            <PostCard 
              id="1"
              title="Getting Started with Next.js 15"
              excerpt="Next.js 15 brings exciting new features including improved performance, better developer experience, and enhanced TypeScript support. Learn how to leverage these features in your projects."
              author="Alex Johnson"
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
              title="Building a Modern Web App with React and TypeScript"
              description="In this tutorial, we'll walk through building a complete web application using React, TypeScript, and modern development practices."
              author="Sarah Williams"
              date="2023-05-15"
              viewCount={342}
              likeCount={42}
              thumbnailUrl="https://images.unsplash.com/photo-1574717024453-200000000000?w=400&h=200&fit=crop"
              duration="24:15"
            />
          </div>
        </div>
      </div>
    </div>
  )
}