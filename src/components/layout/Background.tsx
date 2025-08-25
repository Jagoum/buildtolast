'use client'

import { useEffect, useState } from 'react'

interface BackgroundProps {
  type?: 'study' | 'pray' | 'united' | 'default';
  children?: React.ReactNode;
}

export function Background({ type = 'default', children }: BackgroundProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return null
  }

  const backgroundImages = {
    study: 'https://images.unsplash.com/photo-1527838788-d1b7d1b1d1b1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Placeholder for studying
    pray: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Placeholder for praying
    united: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Placeholder for united
    default: 'https://images.unsplash.com/photo-1527838788-d1b7d1b1d1b1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Default placeholder
  };

  const imageUrl = backgroundImages[type];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Image background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      ></div>
      
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-black opacity-30"></div>

      {/* Subtle pattern overlay (optional, keep for texture) */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      {/* Floating elements for visual interest (optional, keep for subtle motion) */}
      {/* Removed for cleaner blending */}
      {children}
    </div>
  )
}