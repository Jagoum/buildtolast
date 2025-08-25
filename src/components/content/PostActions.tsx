'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'

interface PostActionsProps {
  id: string
  viewCount: number
  likeCount: number
  isPost: boolean
}

export function PostActions({
  id,
  viewCount,
  likeCount,
  isPost
}: PostActionsProps) {
  const { user } = useAuth()
  const [liked, setLiked] = useState(false)
  const [likeCountState, setLikeCountState] = useState(likeCount)
  const [showShare, setShowShare] = useState(false)

  const handleLike = async () => {
    // In a real implementation, this would call Supabase
    if (liked) {
      setLiked(false)
      setLikeCountState(prev => Math.max(0, prev - 1))
    } else {
      setLiked(true)
      setLikeCountState(prev => prev + 1)
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      // Web Share API
      navigator.share({
        title: 'Check out this post',
        url: window.location.href,
      }).catch(console.error)
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const handleSubscribe = () => {
    // In a real implementation, this would call Supabase
    alert('Subscription functionality would be implemented here')
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center space-x-4">
        <button 
          onClick={handleLike}
          className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-colors ${
            liked 
              ? 'bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <motion.div
            whileTap={{ scale: 0.9 }}
            className="flex items-center"
          >
            <span>👍</span>
            <span className="ml-1">{likeCountState}</span>
          </motion.div>
        </button>
        
        <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
          <span>👁️</span>
          <span>{viewCount}</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button 
          onClick={() => setShowShare(!showShare)}
          variant="outline"
          className="flex items-center space-x-1"
        >
          <span>↗️</span>
          <span>Share</span>
        </Button>
        
        <Button 
          onClick={handleSubscribe}
          variant="outline"
          className="flex items-center space-x-1"
        >
          <span>🔔</span>
          <span>Subscribe</span>
        </Button>
        
        {user && (
          <Button 
            onClick={() => {
              // Navigate to edit post
            }}
            variant="outline"
            className="flex items-center space-x-1"
          >
            <span>✏️</span>
            <span>Edit</span>
          </Button>
        )}
      </div>
      
      {showShare && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Share this content</h3>
            <div className="flex space-x-2 mb-4">
              <Button 
                variant="outline"
                className="flex-1"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href)
                  alert('Link copied to clipboard!')
                  setShowShare(false)
                }}
              >
                Copy Link
              </Button>
              <Button 
                variant="outline"
                className="flex-1"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'Check out this post',
                      url: window.location.href,
                    }).catch(console.error)
                  }
                  setShowShare(false)
                }}
              >
                Share
              </Button>
            </div>
            <Button 
              variant="outline"
              className="w-full"
              onClick={() => setShowShare(false)}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}