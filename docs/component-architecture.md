# BuildToLast - Component Architecture

## Overview
This document outlines the component structure and relationships for the BuildToLast website, ensuring a modular, reusable, and maintainable UI system.

## Component Hierarchy

### 1. Layout Components
```
RootLayout
├── Header
│   ├── Logo
│   ├── Navigation
│   ├── UserMenu
│   └── ThemeToggle
├── MainContent
│   ├── HeroSection
│   ├── FeaturedContent
│   ├── ContentGrid
│   └── Footer
└── Footer
```

### 2. Authentication Components
```
AuthLayout
├── SignInForm
├── SignUpForm
└── OAuthButtons
```

### 3. Content Components
```
ContentCard
├── PostCard
│   ├── PostHeader
│   ├── PostContent
│   ├── PostFooter
│   └── PostActions
├── VideoCard
│   ├── VideoHeader
│   ├── VideoPlayer
│   ├── VideoFooter
│   └── VideoActions
└── ContentDetail
    ├── ContentHeader
    ├── ContentBody
    ├── ContentActions
    └── ContentComments
```

### 4. Interactive Components
```
PostActions
├── LikeButton
├── ViewCounter
├── ShareButton
├── SubscribeButton
└── TTSButton

CommentSection
├── CommentForm
├── CommentList
│   ├── CommentItem
│   │   ├── CommentHeader
│   │   ├── CommentContent
│   │   └── CommentActions
│   └── ReplyForm
└── CommentPagination

ContentEditor
├── EditorToolbar
├── EditorContent
└── EditorPreview
```

### 5. Utility Components
```
ThemeToggle
├── ThemeProvider
└── ThemeSwitcher

Notification
├── Toast
└── NotificationProvider

LoadingSpinner
ErrorBoundary
```

## Component Details

### Header Component
- Displays site logo and navigation
- Shows user profile when authenticated
- Contains theme toggle button
- Responsive design for mobile devices

### PostCard Component
- Displays blog post preview
- Shows title, excerpt, author, and date
- Includes thumbnail image
- Shows view count and like count
- Contains action buttons (like, share, subscribe)

### VideoCard Component
- Displays video preview with thumbnail
- Shows title, author, and duration
- Includes YouTube embed preview
- Shows view count and like count
- Contains action buttons (like, share, subscribe)

### ContentDetail Component
- Full content view for posts and videos
- Displays complete content with formatting
- Shows author information
- Includes comment section
- Provides sharing and engagement options

### CommentSection Component
- Displays all comments for a post/video
- Allows users to add new comments
- Supports nested replies
- Shows comment author and timestamp
- Implements comment moderation features

### PostActions Component
- Like button with counter
- View counter that updates in real-time
- Share button with social sharing options
- Subscribe button for content creators
- TTS button to read content aloud

### ContentEditor Component
- Rich text editor for blog posts
- Media upload capabilities
- Preview mode
- Content validation
- Save and publish functionality

### ThemeToggle Component
- Switches between light and dark themes
- Persists user preference
- Uses next-themes for theme management
- Smooth transition animations

## Data Flow

### Authentication Flow
1. User visits site
2. Header checks authentication status
3. If not authenticated, show sign-in options
4. If authenticated, show user menu
5. User can sign in with Google OAuth

### Content Display Flow
1. Main page loads content list
2. Content cards are rendered
3. User clicks on content to view details
4. Content detail page shows full content
5. Comments and engagement features are available

### Engagement Flow
1. User views content
2. View counter increments
3. User can like content
4. Like counter updates
5. User can comment on content
6. Comments are displayed in real-time

## State Management

### Global State
- User authentication status
- Current theme preference
- Notification messages
- Loading states

### Component State
- Form inputs and validation
- Comment text and replies
- Media upload progress
- UI interactions (open/closed panels)

## Responsive Design Considerations

### Mobile View
- Collapsible navigation menu
- Stacked content cards
- Touch-friendly buttons
- Simplified action bar

### Tablet View
- Grid-based content layout
- Side navigation options
- Medium-sized interactive elements

### Desktop View
- Full-width content display
- Sidebar navigation
- Expanded action buttons
- Detailed content previews

## Animation and Motion

### Entrance Animations
- Fade-in for content cards
- Slide-up for comments
- Scale-in for modals

### Interaction Animations
- Button hover effects
- Like button pulse animation
- Form validation feedback
- Loading spinners

### Data Updates
- Smooth transitions for counters
- Real-time updates for views/likes
- Animated notifications