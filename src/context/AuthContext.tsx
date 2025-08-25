'use client'

import { createContext, useContext, useEffect, useState, useMemo, ReactNode } from 'react'
import { createClient } from '@/lib/supabase/client'

interface AuthContextType {
  user: any & { role?: string }
  signInWithGoogle: (role?: string) => Promise<void>
  signOut: () => Promise<void>
  signUpWithEmail: (email: string, password: string, role: string) => Promise<void>
  signInWithEmail: (email: string, password: string) => Promise<void>
  loading: boolean
  isSubscribed: boolean
  checkSubscriptionStatus: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const supabase = useMemo(() => createClient(), [])

  const checkSubscriptionStatus = async () => {
    // Only proceed if user is loaded and has an ID
    if (user && user.id) {
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 means no rows found
        console.error('Error checking subscription status:', error);
        setIsSubscribed(false);
      } else if (data) {
        setIsSubscribed(true);
      } else {
        // No subscription found (PGRST116 or simply no data)
        setIsSubscribed(false);
      }
    } else {
      // User is null or doesn't have an ID, so not subscribed
      setIsSubscribed(false);
    }
  };

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event: any, session: any) => {
        if (session?.user) {
          // Ensure user has a role
          if (!session.user.user_metadata.role) {
            const { data: updatedUser, error } = await supabase.auth.updateUser({
              data: { role: 'reader' },
            });
            if (error) {
              console.error('Error updating user role:', error);
            } else if (updatedUser) {
              setUser({ ...session.user, user_metadata: updatedUser.user.user_metadata });
            } else {
              setUser(session.user);
            }
          } else {
            setUser(session.user);
          }
        } else {
          setUser(null);
        }
        setLoading(false);
        // Call checkSubscriptionStatus after user state is potentially updated
        // and ensure user is available for the check
        if (session?.user?.id) {
          checkSubscriptionStatus();
        } else {
          setIsSubscribed(false); // No user, so not subscribed
        }
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [supabase]); // Removed 'user' from dependency array to prevent infinite loops

  const signInWithGoogle = async (role?: string) => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
        queryParams: { access_type: 'offline', prompt: 'consent' },
      },
    })
    if (error) {
      console.error('Error during Google sign-in:', error);
      throw error;
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Error during sign-out:', error);
      throw error;
    }
  }

  const signUpWithEmail = async (email: string, password: string, role: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
        data: { role }, // Assign selected role
      },
    })
    if (error) {
      console.error('Error during email sign-up:', error);
      throw error;
    }
  }

  const signInWithEmail = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) {
      console.error('Error during email sign-in:', error);
      throw error;
    }
  }

  const value = {
    user,
    signInWithGoogle,
    signOut,
    signUpWithEmail,
    signInWithEmail,
    loading,
    isSubscribed,
    checkSubscriptionStatus,
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}