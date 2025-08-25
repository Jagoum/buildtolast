'use client'

import { Background } from '@/components/layout/Background';

export default function OurVisionPage() {
  return (
    <Background type="default">
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Vision</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          Our vision is to create a platform where individuals can deepen their understanding of the Bible and connect with a global community.
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          We aim to inspire, educate, and empower through God's word.
        </p>
      </div>
    </Background>
  );
}
