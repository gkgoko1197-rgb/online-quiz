'use client';

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuizCreation } from "@/components/quiz-creation-provider";
import { Header } from "@/components/header";

export default function CreateQuizPage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const { setOpen } = useQuizCreation();

  useEffect(() => {
    if (isLoggedIn === undefined) return; 

    if (!isLoggedIn) {
      router.push('/login');
    } else {
      setOpen(true);
      router.back(); 
    }
  }, [isLoggedIn, router, setOpen]);

  return (
    <>
      <Header />
      <main>
      <div className="container mx-auto px-4 py-8 md:py-12 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center mb-4">
            <Skeleton className="h-10 w-3/4 mx-auto mb-2" />
            <Skeleton className="h-6 w-full mx-auto" />
          </div>
          <div className="space-y-6 rounded-lg border bg-card text-card-foreground shadow-sm p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Skeleton className="h-10" />
                  <Skeleton className="h-10" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Skeleton className="h-10" />
                  <Skeleton className="h-10" />
              </div>
              <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
      </main>
    </>
  );
}
