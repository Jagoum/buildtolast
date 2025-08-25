# BuildToLast - Architecture Plan

## Overview
BuildToLast is a modern blog and video platform that allows users to upload content, interact with posts, and receive notifications. The platform supports both blog posts and YouTube videos with comprehensive engagement features.

## Technology Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS with custom themes
- **State Management**: React Context API + Supabase Realtime
- **Authentication**: Google OAuth via Supabase
- **Database**: Supabase PostgreSQL
- **Storage**: Supabase Storage
- **UI Components**: Framer Motion for animations, next-themes for theme switching
- **TTS**: Groq API
- **Deployment**: Vercel

## Project Structure
```
buildtolast/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── (auth)/             # Authentication routes
│   │   ├── (dashboard)/        # User dashboard
│   │   ├── (public)/           # Public routes
│   │   ├── api/                # API routes
│   │   └── layout.tsx          # Root layout
│   ├── components/             # Reusable UI components
│   │   ├── auth/               # Authentication components
│   │   ├── blog/               # Blog post components
│   │   ├── video/              # Video components
│   │   ├── ui/                 # Basic UI components
│   │   └── layout/             # Layout components
│   ├── lib/                    # Utility functions and Supabase client
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript types
│   └── utils/                  # Helper functions
├── public/                     # Static assets
└── docs/                       # Documentation
```

## Database Schema (Supabase)

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Posts Table
```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  thumbnail_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  published BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0
);
```

### Videos Table
```sql
CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  youtube_url TEXT,
  thumbnail_url TEXT,
  duration INTEGER, -- in seconds
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  published BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0
);
```

### Comments Table
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  video_id UUID REFERENCES videos(id) ON DELETE CASCADE,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Subscriptions Table
```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscriber_id UUID REFERENCES users(id) ON DELETE CASCADE,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Views Table
```sql
CREATE TABLE views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  video_id UUID REFERENCES videos(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  viewed_at TIMESTAMP DEFAULT NOW()
);
```

### Likes Table
```sql
CREATE TABLE likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  video_id UUID REFERENCES videos(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Core Features Implementation

### 1. Authentication System
- Google OAuth integration via Supabase Auth
- User session management
- Protected routes for content creators
- Public access for readers

### 2. Content Management
- Blog post creation with rich text editor
- Video upload (YouTube URL storage)
- Media preview and thumbnails
- Content scheduling

### 3. Engagement Features
- View tracking with real-time updates
- Like functionality with counters
- Comment system with nested replies
- Share functionality (social media, copy link)
- Subscription system for notifications

### 4. User Experience
- Theme switching (light/dark mode)
- Responsive design for all devices
- Motion effects for enhanced UX
- TTS functionality for blog content

### 5. Technical Implementation
- Supabase Realtime for live updates
- Supabase Storage for media files
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Next.js App Router for routing

## API Endpoints

### Authentication
- `POST /api/auth/signin` - Google OAuth sign in
- `POST /api/auth/signout` - Sign out
- `GET /api/auth/user` - Get current user

### Posts
- `GET /api/posts` - Get all published posts
- `GET /api/posts/:id` - Get specific post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Videos
- `GET /api/videos` - Get all published videos
- `GET /api/videos/:id` - Get specific video
- `POST /api/videos` - Create new video
- `PUT /api/videos/:id` - Update video
- `DELETE /api/videos/:id` - Delete video

### Comments
- `GET /api/comments` - Get comments for post/video
- `POST /api/comments` - Create new comment
- `DELETE /api/comments/:id` - Delete comment

### Engagement
- `POST /api/views` - Record view
- `POST /api/likes` - Record like
- `DELETE /api/likes/:id` - Remove like

### Subscriptions
- `POST /api/subscriptions` - Subscribe to author
- `DELETE /api/subscriptions/:id` - Unsubscribe

## Deployment Configuration

### Vercel Configuration
- Environment variables for Supabase and Groq
- Build settings for Next.js 15
- Custom domain setup
- Automatic deployment on GitHub push

### Supabase Setup
- Create new Supabase project
- Configure authentication with Google
- Set up storage buckets for media
- Configure database tables and relationships
- Set up Realtime subscriptions