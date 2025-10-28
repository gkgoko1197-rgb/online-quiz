
'use client';

import { LoginForm } from "@/components/auth/login-form";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { FaFacebook, FaGithub, FaGoogle } from "react-icons/fa";

const AnimatedBackground = () => (
  <>
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
      <div className="shape-container">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
      </div>
    </div>
    <style jsx global>{`
      .shape-container {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      .shape {
        position: absolute;
        border-radius: 50%;
        background: linear-gradient(135deg, rgba(50, 100, 255, 0.4), rgba(100, 150, 255, 0.6));
        filter: blur(20px);
        animation: float 20s infinite ease-in-out;
      }
      
      .shape-1 {
        width: 250px;
        height: 250px;
        top: 10%;
        left: 15%;
        animation-duration: 25s;
        animation-delay: 0s;
        opacity: 0.7;
        clip-path: polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%);
      }

      .shape-2 {
        width: 200px;
        height: 200px;
        top: 60%;
        left: 5%;
        animation-duration: 30s;
        animation-delay: -5s;
        opacity: 0.6;
        border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
      }

      .shape-3 {
        width: 300px;
        height: 300px;
        top: 20%;
        right: 10%;
        animation-duration: 20s;
        animation-delay: -10s;
        opacity: 0.5;
        border-radius: 80% 20% 70% 30% / 50% 60% 30% 40%;
      }
      
      .shape-4 {
        width: 150px;
        height: 150px;
        top: 75%;
        left: 60%;
        animation-duration: 35s;
        animation-delay: -2s;
        opacity: 0.8;
        clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
      }

      .shape-5 {
        width: 400px;
        height: 400px;
        top: 50%;
        left: 40%;
        animation-duration: 40s;
        animation-delay: -8s;
        opacity: 0.4;
        border-radius: 30% 70% 20% 80% / 60% 30% 70% 40%;
      }

      @keyframes float {
        0% {
          transform: translate(0, 0) rotate(0deg);
        }
        25% {
          transform: translate(20px, 40px) rotate(45deg);
        }
        50% {
          transform: translate(-30px, -10px) rotate(90deg);
        }
        75% {
          transform: translate(10px, -50px) rotate(135deg);
        }
        100% {
          transform: translate(0, 0) rotate(0deg);
        }
      }
    `}</style>
  </>
);


export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#0d255c]">
      <Header />
      <AnimatedBackground />
      <main className="relative z-10 flex items-center justify-center pt-16" style={{minHeight: 'calc(100vh - 4rem)'}}>
        <Card className="w-full max-w-md bg-white/10 backdrop-blur-lg border-white/20 text-white rounded-2xl shadow-2xl">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <p className="text-sm font-bold text-white/80 tracking-wider">YOUR LOGO</p>
            </div>
            
            <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

            <LoginForm />
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/20" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-transparent px-2 text-white/80 backdrop-blur-sm">
                  or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Button variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">
                <FaGoogle className="h-5 w-5" />
              </Button>
              <Button variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">
                <FaGithub className="h-5 w-5" />
              </Button>
              <Button variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">
                <FaFacebook className="h-5 w-5" />
              </Button>
            </div>

            <p className="mt-6 text-center text-xs text-white/60">
              Don't have an account yet?{' '}
              <Link href="/signup" className="text-white hover:underline">
                Register for free
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
