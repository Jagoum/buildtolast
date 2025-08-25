'use client'

import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'

export default function AuthTestPage() {
  const { user, signInWithGoogle, signOut, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Authentication Test</h1>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">User Status</h2>
          
          {user ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                {user.user_metadata?.avatar_url ? (
                  <img 
                    src={user.user_metadata.avatar_url} 
                    alt={user.user_metadata.full_name || user.email} 
                    className="w-16 h-16 rounded-full"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                    <span className="text-gray-500 dark:text-gray-300 font-medium">
                      {user.email.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {user.user_metadata?.full_name || user.email.split('@')[0]}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
                </div>
              </div>
              
              <Button 
                onClick={signOut}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                You are not currently signed in.
              </p>
              <Button 
                onClick={() => signInWithGoogle()}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Sign In with Google
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}