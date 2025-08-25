
# BuildToLast - UI Components Design Plan (Continued)

## Core UI Components (Continued)

#### PostActions Component (Continued)
File: src/components/content/PostActions.tsx
```typescript
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/hooks/useToast'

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
  const { toast } = useToast()
  const [liked, setLiked] = useState(false)
  const [likeCountState, setLikeCountState] = useState(likeCount)
  
  const handleLike = async () => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be logged in to like content.",
        variant: "destructive"
      })
      return
    }
    
    if (liked) {
      // Unlike functionality would go here
      setLiked(false)
      setLikeCountState(prev => Math.max(0, prev - 1))
    } else {
      // Like functionality would go here
      setLiked(true)
      setLikeCountState(prev => prev + 1)
    }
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
        <button className="flex items-center space-x-1 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors">
          <span>💬</span>
          <span>Comment</span>
        </button>
        
        <button className="flex items-center space-x-1 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors">
          <span>↗️</span>
          <span>Share</span>
        </button>
        
        <button className="flex items-center space-x-1 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors">
          <span>🔔</span>
          <span>Subscribe</span>
        </button>
      </div>
    </div>
  )
}
```

#### CommentSection Component
File: src/components/comments/CommentSection.tsx
```typescript
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { CommentForm } from '@/components/comments/CommentForm'
import { CommentItem } from '@/components/comments/CommentItem'

interface CommentSectionProps {
  contentId: string
  isPost: boolean
}

export function CommentSection({ contentId, isPost }: CommentSectionProps) {
  const { user } = useAuth()
  const [comments, setComments] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  
  // In a real implementation, this would fetch comments from Supabase
  // const fetchComments = async () => {
  //   setLoading(true)
  //   const commentsData = await commentsService.getComments(contentId, isPost)
  //   setComments(commentsData)
  //   setLoading(false)
  // }
  
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
        Comments ({comments.length})
      </h3>
      
      {user ? (
        <CommentForm 
          contentId={contentId} 
          isPost={isPost} 
          onCommentSubmit={() => {
            // Refresh comments after submission
            // fetchComments()
          }}
        />
      ) : (
        <div className="bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg">
          <p className="text-gray-600 dark:text-gray-300 mb-2">
            Please <a href="/signin" className="text-blue-600 hover:underline">sign in</a> to leave a comment.
          </p>
        </div>
      )}
      
      <div className="space-y-4">
        {comments.map((comment) => (
          <motion.div
            key={comment.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <CommentItem comment={comment} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
```

#### CommentItem Component
File: src/components/comments/CommentItem.tsx
```typescript
import { format } from 'date-fns'

interface CommentItemProps {
  comment: {
    id: string
    author: string
    content: string
    date: string
    avatar?: string
  }
}

export function CommentItem({ comment }: CommentItemProps) {
  return (
    <div className="flex space-x-3">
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
              {format(new Date(comment.date), 'MMM d, yyyy')}
            </span>
          </div>
          <p className="text-gray-700 dark:text-gray-300">
            {comment.content}
          </p>
        </div>
      </div>
    </div>
  )
}
```

## Utility Components

### ThemeToggle Component
File: src/components/layout/ThemeToggle.tsx
```typescript
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </Button>
  )
}
```

### LoadingSpinner Component
File: src/components/ui/LoadingSpinner.tsx
```typescript
export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )
}
```

## Responsive Design Implementation

### Mobile-First Approach
All components are designed with mobile-first principles:
- Flexible grid layouts using Tailwind's responsive classes
