'use client'

import { Background } from '@/components/layout/Background';

export default function AboutPage() {
  return (
    <Background type="default">
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">About Us</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          This is the About Us page. Here you can learn more about our mission and values.
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          We are dedicated to sharing God's word and fostering a community of believers.
        </p>
      </div>
    </Background>
  );
}
