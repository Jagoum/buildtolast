'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/\-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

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
  const { user, isSubscribed } = useAuth()
  const [liked, setLiked] = useState(false)
  const [likeCountState, setLikeCountState] = useState(likeCount)
  const [showShare, setShowShare] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    if (user) {
      const checkLiked = async () => {
        try {
          const { data, error } = await supabase
            .from('likes')
            .select('*')
            .eq('user_id', user.id)
            .eq(isPost ? 'post_id' : 'video_id', id)
            .single();
          if (error) throw error;
          if (data) {
            setLiked(true);
          }
        } catch (error) {
          console.error('Error checking if liked:', error);
        }
      };
      checkLiked();
    }
  }, [user, id, isPost]);

  const handleLike = async () => {
    if (!user) {
      alert('Please sign in to like this content.');
      return;
    }

    if (!isSubscribed) {
      alert('Please subscribe to like this content.');
      return;
    }

    if (liked) {
      const { error } = await supabase
        .from('likes')
        .delete()
        .eq('user_id', user.id)
        .eq(isPost ? 'post_id' : 'video_id', id);

      if (error) {
        console.error('Error unliking:', error);
        alert('Failed to unlike. Please try again.');
      } else {
        setLiked(false);
        setLikeCountState(prev => Math.max(0, prev - 1));
      }
    } else {
      const { error } = await supabase.from('likes').insert([
        {
          user_id: user.id,
          [isPost ? 'post_id' : 'video_id']: id,
        },
      ]);

      if (error) {
        console.error('Error liking:', error);
        alert('Failed to like. Please try again.');
      } else {
        setLiked(true);
        setLikeCountState(prev => prev + 1);
      }
    }
  };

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

  const handleSubscribe = async () => {
    if (!user) {
      alert('Please sign in to subscribe to notifications.');
      return;
    }

    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      alert('Push notifications are not supported by your browser.');
      return;
    }

    const registration = await navigator.serviceWorker.ready;
    const existingSubscription = await registration.pushManager.getSubscription();

    if (existingSubscription) {
      alert('You are already subscribed.');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      alert('You have denied notification permission.');
      return;
    }

    const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    if (!vapidPublicKey) {
      console.error('VAPID public key not found.');
      alert('Subscription failed. Please try again later.');
      return;
    }

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    });

    const { data, error } = await supabase.from('subscriptions').insert([
      {
        user_id: user?.id,
        endpoint: subscription.endpoint,
        p256dh: subscription.toJSON().keys?.p256dh,
        auth: subscription.toJSON().keys?.auth,
      },
    ]);

    if (error) {
      console.error('Error saving subscription:', error);
      alert('Failed to subscribe. Please try again.');
      return;
    }

    alert('You have been subscribed successfully!');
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