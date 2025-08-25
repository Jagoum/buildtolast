
# BuildToLast - Supabase Implementation Plan (Continued)

## Data Access Patterns (Continued)

### 2. Videos Service
File: src/lib/services/videosService.ts
```typescript
import { supabase } from '@/lib/supabaseClient'

export const videosService = {
  // Get all published videos
  async getVideos(limit = 10, offset = 0) {
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)
    
    if (error) throw error
    return data
  },

  // Get a specific video
  async getVideo(id: string) {
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // Create a new video
  async createVideo(video: any) {
    const { data, error } = await supabase
      .from('videos')
      .insert([video])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Update a video
  async updateVideo(id: string, updates: any) {
    const { data, error } = await supabase
      .from('videos')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Delete a video
  async deleteVideo(id: string) {
    const { error } = await supabase
      .from('videos')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  },

  // Increment view count
  async incrementView(videoId: string) {
    const { data, error } = await supabase
      .from('videos')
      .update({ view_count: supabase.rpc('increment_view_count', { video_id: videoId }) })
      .eq('id', videoId)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Like a video
  async likeVideo(videoId: string, userId: string) {
    const { data, error } = await supabase
      .from('likes')
      .insert([{ video_id: videoId, user_id: userId }])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Unlike a video
  async unlikeVideo(likeId: string) {
    const { error } = await supabase
      .from('likes')
      .delete()
      .eq('id', likeId)
    
    if (error) throw error
    return true
  }
}
```

### 3. Comments Service
File: src/lib/services/commentsService.ts
```typescript
import { supabase } from '@/lib/supabaseClient'

export const commentsService = {
  // Get comments for a post
  async getPostComments(postId: string) {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', { ascending: true })
    
    if (error) throw error
    return data
  },

  // Get comments for a video
  async getVideoComments(videoId: string) {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('video_id', videoId)
      .order('created_at', { ascending: true })
    
    if (error) throw error
    return data
  },

  // Create a new comment
  async createComment(comment: any) {
    const { data, error } = await supabase
      .from('comments')
      .insert([comment])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Delete a comment
  async deleteComment(id: string) {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}
```

### 4. Subscriptions Service
File: src/lib/services/subscriptionsService.ts
```typescript
import { supabase } from '@/lib/supabaseClient'

export const subscriptionsService = {
  // Subscribe to an author
  async subscribe(subscriberId: string, authorId: string) {
    const { data, error } = await supabase
      .from('subscriptions')
      .insert([{ subscriber_id: subscriberId, author_id: authorId }])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Unsubscribe from an author
  async unsubscribe(subscriptionId: string) {
    const { error } = await supabase
      .from('subscriptions')
      .delete()
      .eq('id', subscriptionId)
    
    if (error) throw error
    return true
  },

  // Check if user is subscribed to an author
  async isSubscribed(subscriberId: string, authorId: string) {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('id')
      .eq('subscriber_id', subscriberId)
      .eq('author_id', authorId)
      .single()
    
    if (error) return false
    return data !== null
  },

  // Get subscribers for an author
  async getSubscribers(authorId: string) {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('subscriber_id')
      .eq('author_id', authorId)
    
    if (error) throw error
    return data
  }
}
```

## Realtime Subscriptions

### 1. View Count Updates
```typescript
// In a component that displays content
const setupRealtimeViews = (contentId: string) => {
  const channel = supabase
    .from(`views:content_id=eq.${contentId}`)
    .on('INSERT', (payload) => {
      // Update view count in UI
      console.log('New view:', payload.new)
    })
    .subscribe()
  
  return channel
}
```

### 2. Like Updates
```typescript
const setupRealtimeLikes = (contentId: string) => {
  const channel = supabase
    .from(`likes:content_id=eq.${contentId}`)
    .on('INSERT', (payload) => {
      // Update like count in UI
      console.log('New like:', payload.new)
    })
    .on('DELETE', (payload) => {
      // Update like count in UI
      console.log('Like removed:', payload.old)
    })
    .subscribe()
  
  return channel
}
```

## Database Functions

### 1. Increment View Count Function
```sql
CREATE OR REPLACE FUNCTION increment_view_count(post_id UUID)
RETURNS INTEGER AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE posts 
  SET view_count = view_count + 1 
  WHERE id = post_id;
  
  SELECT view_count FROM posts WHERE id = post_id INTO new_count;
  RETURN new_count;
END;
$$ LANGUAGE plpgsql;
```

### 2. Increment View Count Function for Videos
```sql
CREATE OR REPLACE FUNCTION increment_view_count(video_id UUID)
RETURNS INTEGER AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE videos 
  SET view_count = view_count + 1 
  WHERE id = video_id;
  
  SELECT view_count FROM videos WHERE id = video_id INTO new_count;
  RETURN new_count;
END;
$$ LANGUAGE plpgsql;
```

## Environment Configuration

### 1. Environment Variables Setup
Create a `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 2. Supabase Auth Configuration
In Supabase Dashboard:
- Enable Google OAuth provider
- Configure redirect URLs
- Set up email verification if needed
- Configure passwordless login options

## Security Considerations

### 1. Row Level Security (RLS)
Enable RLS on all tables:
```sql
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE views ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
```

### 2. Policies
```sql
-- Posts policies
CREATE POLICY "Users can view published posts" ON posts
FOR SELECT USING (published = true);

CREATE POLICY "Users can create posts" ON posts
FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their posts" ON posts
FOR UPDATE USING (auth.uid()