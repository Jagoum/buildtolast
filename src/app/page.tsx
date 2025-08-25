'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.push('/landing');
  }, [router]);

  return null; // This page will always redirect, so no content is needed
}