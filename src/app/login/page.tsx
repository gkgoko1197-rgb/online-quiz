

'use client';

import { LoginForm } from "@/components/auth/login-form";
import { BrainCircuit } from 'lucide-react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/header";

export default function LoginPage() {
  return (
    <>
      <Header />
      <main>
      <div className="container flex h-[calc(100vh-4rem)] items-center justify-center py-12">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Log In</CardTitle>
            <CardDescription>Welcome back! Please enter your details.</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline">
                    <FaGoogle className="mr-2" />
                    Google
                </Button>
                <Button variant="outline">
                    <FaGithub className="mr-2" />
                    GitHub
                </Button>
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Don't have an account yet?{' '}
              <Link href="/signup" className="text-primary hover:underline">
                Register
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
      </main>
    </>
  );
}
