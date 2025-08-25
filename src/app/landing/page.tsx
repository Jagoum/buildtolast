'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { Background } from '@/components/layout/Background';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const { user, signInWithGoogle } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <Background type="united">
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center text-center p-4 min-h-screen"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight"
          variants={itemVariants}
        >
          Unlock Exclusive Content
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-10 max-w-3xl"
          variants={itemVariants}
        >
          Subscribe to BuildToLast to get full access to all blog posts, videos, and interactive features like commenting and liking.
        </motion.p>
        
        <motion.div
          className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-12"
          variants={itemVariants}
        >
          {!user ? (
            <Button
              onClick={() => signInWithGoogle()}
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-10 py-5 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Sign In to Subscribe
            </Button>
          ) : (
            <Button
              asChild
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-10 py-5 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              <Link href="/subscribe">Subscribe Now</Link>
            </Button>
          )}
          <Button
            asChild
            variant="outline"
            className="text-lg px-10 py-5 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-gray-700"
          >
            <Link href="/posts">Browse Public Posts</Link>
          </Button>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full px-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Full Access</h3>
            <p className="text-gray-700 dark:text-gray-300 text-base">Read all premium blog posts and watch exclusive videos.</p>
          </motion.div>
          <motion.div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Engage & Interact</h3>
            <p className="text-gray-700 dark:text-gray-300 text-base">Like, comment, and share your favorite content.</p>
          </motion.div>
          <motion.div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Stay Updated</h3>
            <p className="text-gray-700 dark:text-gray-300 text-base">Receive notifications for new content and updates.</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </Background>
  );
}