
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useUser } from '@/components/user-provider';
import { Input } from '@/components/ui/input';
import { User, Lock, BrainCircuit } from 'lucide-react';
import Link from 'next/link';

function Bubbles() {
  const [bubbles, setBubbles] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generatedBubbles = Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className="bubble"
        style={{
          '--size': `${2 + Math.random() * 4}rem`,
          '--left': `${Math.random() * 100}%`,
          '--animation-delay': `${Math.random() * 10}s`,
          '--animation-duration': `${5 + Math.random() * 10}s`,
        } as React.CSSProperties}
      ></div>
    ));
    setBubbles(generatedBubbles);
  }, []);

  return <>{bubbles}</>;
}


export default function LoginPage() {
  const { user, login } = useUser();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (user) {
      router.push('/home');
    }
  }, [user, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#3A57E0]">
      {isClient && <Bubbles />}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm text-white">
          <div className="mx-auto mb-8 flex justify-center">
              <BrainCircuit className="h-20 w-20" />
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
              <Input 
                id="username" 
                type="text" 
                placeholder="USERNAME" 
                className="bg-transparent border-white/50 rounded-md pl-10 text-white placeholder:text-gray-300 focus:border-white"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
              <Input 
                id="password" 
                type="password" 
                placeholder="PASSWORD" 
                className="bg-transparent border-white/50 rounded-md pl-10 text-white placeholder:text-gray-300 focus:border-white"
              />
            </div>

            <Button type="submit" className="w-full bg-white text-[#3A57E0] hover:bg-gray-200">
              LOGIN
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link href="#" className="text-sm text-gray-200 hover:text-white">
              Forgot password?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
