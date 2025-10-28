
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/components/user-provider';
import { Skeleton } from '@/components/ui/skeleton';
import { HomePageContent } from '@/components/home-page-content';

function LoadingSkeleton() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center">
                    <Skeleton className="h-8 w-24" />
                    <div className="flex-1" />
                    <Skeleton className="h-8 w-8 rounded-full" />
                </div>
            </header>
            <main>
                <section className="relative w-full overflow-hidden bg-black h-[calc(50vh+200px)]">
                     <div className="container mx-auto px-4 h-full flex items-center">
                        <div className="w-1/2 space-y-4">
                            <Skeleton className="h-12 w-3/4" />
                            <Skeleton className="h-6 w-full" />
                            <Skeleton className="h-10 w-32" />
                        </div>
                     </div>
                </section>
            </main>
        </div>
    )
}

export default function Home() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <LoadingSkeleton />;
  }

  return <HomePageContent />;
}
