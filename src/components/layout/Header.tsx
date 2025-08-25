'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { UserMenu } from '@/components/layout/UserMenu'

export function Header() {
  const { user, loading } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (loading) {
    return (
      <header className="border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-blue-600">BuildToLast</h1>
          </div>
          <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        </div>
      </header>
    )
  }

  return (
    <header className="border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Link href="/" className="text-2xl font-bold text-blue-600">BuildToLast</Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/posts" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">Posts</Link>
            <Link href="/videos" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">Videos</Link>
            <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">Contact</Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            {user ? (
              <UserMenu user={user} />
            ) : (
              <Button 
                onClick={() => {
                  // This will be implemented in the auth component
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Sign In
              </Button>
            )}
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors py-2">Home</Link>
              <Link href="/posts" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors py-2">Posts</Link>
              <Link href="/videos" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors py-2">Videos</Link>
              <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors py-2">Contact</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}