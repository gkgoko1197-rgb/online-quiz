
'use client';

import { LoginForm } from "@/components/auth/login-form";
import { BrainCircuit } from 'lucide-react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import Link from "next/link";
import { cn } from "@/lib/utils";

const AnimatedShape = ({ className, animation }: { className: string, animation: string }) => (
  <div
    className={cn(
      "absolute rounded-full bg-gradient-to-br from-blue-400 to-blue-600 opacity-50",
      className
    )}
    style={{ animation }}
  />
);

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#0a1a3a] via-[#0f2a5f] to-[#0a1a3a]">
      {/* Animated Shapes */}
      <AnimatedShape className="h-48 w-48 -top-20 -left-20" animation="float 15s ease-in-out infinite" />
      <AnimatedShape className="h-64 w-64 -bottom-32 -right-24" animation="float 18s ease-in-out infinite reverse" />
      <AnimatedShape className="h-32 w-32 top-1/2 left-1/4" animation="float 20s ease-in-out infinite" />
      <AnimatedShape className="h-40 w-40 bottom-1/4 right-1/4" animation="float 12s ease-in-out infinite reverse" />
      <AnimatedShape className="h-24 w-24 top-20 right-20" animation="float 16s ease-in-out infinite" />

      {/* Glassmorphism container */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-black/10 backdrop-blur-lg border border-white/10 shadow-2xl">
          <div className="p-8 text-white">
            <div className="mb-6 flex flex-col items-center gap-2">
                <BrainCircuit className="h-8 w-8 text-white" />
                <span className="text-sm font-light tracking-wider">YOUR LOGO</span>
            </div>
            <h2 className="mb-1 text-2xl font-bold text-center">Login</h2>
            
            <LoginForm />
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/20" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#102453] px-2 text-muted-foreground">
                  or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="bg-transparent text-white hover:bg-white/10 hover:text-white border-white/20">
                    <FaGoogle className="mr-2" />
                    Google
                </Button>
                <Button variant="outline" className="bg-transparent text-white hover:bg-white/10 hover:text-white border-white/20">
                    <FaGithub className="mr-2" />
                    GitHub
                </Button>
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">
              Don't have an account yet?{' '}
              <Link href="/signup" className="text-blue-400 hover:underline">
                Register for free
              </Link>
            </p>
          </div>
        </div>
      </div>

       <style jsx global>{`
        @keyframes float {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(20px, -30px) rotate(180deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
