'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { PostActions } from '@/components/content/PostActions'
import { TTSPlayer } from '@/components/content/TTSPlayer'
import { CommentSection } from '@/components/comments/CommentSection'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const { user, loading } = useAuth()
  const [post, setPost] = useState<any>(null)
  const [loadingPost, setLoadingPost] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // In a real implementation, this would fetch from Supabase
    const fetchPost = async () => {
      try {
        setLoadingPost(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // Mock data for demonstration
        setPost({
          id: params.id,
          title: "The Power of Persistence in Technology",
          content: `<p>Technology evolves at an unprecedented pace, and those who persist in learning and adapting are the ones who thrive. In this digital age, the ability to continuously learn new skills and technologies is not just an advantage—it's a necessity.</p>
          
          <p>Consider the journey of a developer who started with basic HTML and CSS. Over time, they learned JavaScript, then frameworks like React and Next.js, and now they're building complex applications. This journey wasn't easy, but persistence made it possible.</p>
          
          <h2>Key Principles of Persistence</h2>
          <ul>
            <li>Set clear goals and milestones</li>
            <li>Embrace failures as learning opportunities</li>
            <li>Build a supportive community</li>
            <li>Maintain curiosity and continuous learning</li>
          </ul>
          
          <p>The path to mastery is rarely linear. There will be setbacks, but those who persist through challenges often find themselves at the forefront of innovation.</p>`,
          author: "Alex Johnson",
          date: "2023-05-15",
          viewCount: 125,
          likeCount: 24,
          thumbnailUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=400&fit=crop"
        })
      } catch (err) {
        setError('Failed to load post')
        console.error(err)
      } finally {
        setLoadingPost(false)
      }
    }

    fetchPost()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-md">
          <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Error</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{error}</p>
          <Button 
            onClick={() => window.history.back()}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  if (loadingPost) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-md">
          <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Post Not Found</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">The post you're looking for doesn't exist.</p>
          <Button 
            onClick={() => window.location.href = '/'}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Go Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <article className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            {post.thumbnailUrl && (
              <div className="h-64 md:h-96 overflow-hidden">
                <img 
                  src={post.thumbnailUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="p-6 md:p-8">
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
                <span className="mx-2">•</span>
                <span>{post.author}</span>
              </div>
              
              <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                {post.title}
              </h1>
              
              <div 
                className="prose prose-lg dark:prose-invert max-w-none mb-8"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <TTSPlayer text={post.content} />
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
                <PostActions 
                  id={post.id}
                  viewCount={post.viewCount}
                  likeCount={post.likeCount}
                  isPost={true}
                />
              </div>
            </div>
          </article>
          
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <CommentSection contentId={post.id} isPost={true} />
          </div>
        </div>
      </div>
    </div>
  )
}