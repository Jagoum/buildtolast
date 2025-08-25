'use client'

import { format } from 'date-fns'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface PostCardProps {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  viewCount: number
  likeCount: number
  thumbnailUrl?: string
}

export function PostCard({
  id,
  title,
  excerpt,
  author,
  date,
  viewCount,
  likeCount,
  thumbnailUrl
}: PostCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      {thumbnailUrl ? (
        <div className="h-48 overflow-hidden">
          <img 
            src={thumbnailUrl} 
            alt={title} 
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48" />
      )}
      
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
          <span>{format(new Date(date), 'MMM d, yyyy')}</span>
          <span className="mx-2">•</span>
          <span>{author}</span>
        </div>
        
        <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          <Link href={`/posts/${id}`}>{title}</Link>
        </h2>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {excerpt}
        </p>
        
        <div className="flex justify-between items-center">
          <div className="flex space-x-4 text-sm text-gray-500 dark:text-gray-400">
            <span>👁️ {viewCount}</span>
            <span>👍 {likeCount}</span>
          </div>
          
          <Link 
            href={`/posts/${id}`} 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
          >
            Read more
          </Link>
        </div>
      </div>
    </motion.article>
  )
}