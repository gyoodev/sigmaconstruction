'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminSettingsIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/admin/settings/general');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        <span className="font-mono text-xs text-gold uppercase tracking-widest">
          REDIRECTING TO GENERAL SETTINGS...
        </span>
      </div>
    </div>
  );
}
