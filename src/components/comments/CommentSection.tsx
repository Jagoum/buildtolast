'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

interface Comment {
  id: string
  author: string
  content: string
  date: string
  avatar?: string
}

interface CommentSectionProps {
  contentId: string
  isPost: boolean
}

export function CommentSection({ contentId, isPost }: CommentSectionProps) {
  const { user, loading } = useAuth()
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Jane Smith',
      content: 'Great insights! This really helped me understand the concept better.',
      date: '2023-05-16',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      id: '2',
      author: 'John Doe',
      content: 'I completely agree with your points. The persistence aspect is so important in tech.',
      date: '2023-05-17',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    }
  ])
  const [newComment, setNewComment] = useState('')
  const [loadingComments, setLoadingComments] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return
    
    setLoadingSubmit(true)
    
    try {
      // In a real implementation, this would save to Supabase
      const comment: Comment = {
        id: (comments.length + 1).toString(),
        author: user.user_metadata?.full_name || user.email.split('@')[0],
        content: newComment,
        date: new Date().toISOString().split('T')[0],
        avatar: user.user_metadata?.avatar_url
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setComments([comment, ...comments])
      setNewComment('')
    } catch (error) {
      console.error('Error submitting comment:', error)
    } finally {
      setLoadingSubmit(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
        Comments ({comments.length})
      </h3>
      
      {user ? (
        <form onSubmit={handleSubmitComment} className="space-y-4">
          <div>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Share your thoughts..."
              rows={3}
              required
            />
          </div>
          <div className="flex justify-end">
            <Button 
              type="submit" 
              disabled={loadingSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loadingSubmit ? 'Posting...' : 'Post Comment'}
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg">
          <p className="text-gray-600 dark:text-gray-300 mb-2">
            Please <a href="/auth/signin" className="text-blue-600 hover:underline">sign in</a> to leave a comment.
          </p>
        </div>
      )}
      
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex space-x-3">
            {comment.avatar ? (
              <img 
                src={comment.avatar} 
                alt={comment.author} 
                className="w-10 h-10 rounded-full"
              />
            ) : (
              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                <span className="text-gray-500 dark:text-gray-300 font-medium">
                  {comment.author.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            
            <div className="flex-1">
              <div className="bg-gray-50 dark:bg-gray-700/30 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {comment.author}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(comment.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">
                  {comment.content}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}