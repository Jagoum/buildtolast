'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { createClient } from '@/lib/supabase/client'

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
  const { user, loading, isSubscribed } = useAuth()
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [loadingComments, setLoadingComments] = useState(true)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const fetchComments = async () => {
      setLoadingComments(true);
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq(isPost ? 'post_id' : 'video_id', contentId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching comments:', error);
      } else {
        setComments(data || []);
      }
      setLoadingComments(false);
    };
    fetchComments();
  }, [contentId, isPost]);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return

    if (!isSubscribed) {
      alert('Please subscribe to leave a comment.');
      return;
    }
    
    setLoadingSubmit(true)
    
    try {
      const { data, error } = await supabase.from('comments').insert([
        {
          user_id: user.id,
          content: newComment,
          [isPost ? 'post_id' : 'video_id']: contentId,
        },
      ]).select();

      if (error) {
        throw error;
      }
      
      setComments((prevComments) => [
        {
          id: data[0].id,
          author: user.user_metadata?.full_name || user.email.split('@')[0],
          content: newComment,
          date: new Date(data[0].created_at).toISOString().split('T')[0],
          avatar: user.user_metadata?.avatar_url,
        },
        ...prevComments,
      ]);
      setNewComment('')
    } catch (error) {
      console.error('Error submitting comment:', error)
      alert('Failed to submit comment. Please try again.');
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
        isSubscribed ? (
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
              Please subscribe to leave a comment.
            </p>
          </div>
        )
      ) : (
        <div className="bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg">
          <p className="text-gray-600 dark:text-gray-300 mb-2">
            Please <a href="/signin" className="text-blue-600 hover:underline">sign in</a> to leave a comment.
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