'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminLoginCard from '../components/AdminLoginCard.jsx';

export default function LoginView() {
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.user) router.replace('/admin');
      })
      .catch(() => {});
  }, [router]);

  return <AdminLoginCard onSuccess={() => router.push('/admin')} />;
}
