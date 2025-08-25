'use client'

import { format } from 'date-fns'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface VideoCardProps {
  id: string
  title: string
  description: string
  author: string
  date: string
  viewCount: number
  likeCount: number
  thumbnailUrl?: string
  duration?: string
}

export function VideoCard({
  id,
  title,
  description,
  author,
  date,
  viewCount,
  likeCount,
  thumbnailUrl,
  duration
}: VideoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative">
        {thumbnailUrl ? (
          <img 
            src={thumbnailUrl} 
            alt={title} 
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48" />
        )}
        
        {duration && (
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
            {duration}
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
          <span>{format(new Date(date), 'MMM d, yyyy')}</span>
          <span className="mx-2">•</span>
          <span>{author}</span>
        </div>
        
        <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          <Link href={`/videos/${id}`}>{title}</Link>
        </h2>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {description}
        </p>
        
        <div className="flex justify-between items-center">
          <div className="flex space-x-4 text-sm text-gray-500 dark:text-gray-400">
            <span>👁️ {viewCount}</span>
            <span>👍 {likeCount}</span>
          </div>
          
          <Link 
            href={`/videos/${id}`} 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
          >
            Watch
          </Link>
        </div>
      </div>
    </motion.article>
  )
}