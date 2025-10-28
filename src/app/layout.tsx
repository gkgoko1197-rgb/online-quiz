import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { AuthProvider } from "@/hooks/use-auth-provider";
import { QuizCreationProvider } from "@/components/quiz-creation-provider";
import { CreateQuizSheet } from "@/components/quiz/create-quiz-sheet";
import { LoginPanelProvider } from "@/components/auth/login-panel-provider";
import { SlideDownLogin } from "@/components/auth/slide-down-login";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
});

export const metadata: Metadata = {
  title: "QuizMe - Your Ultimate Quiz Companion",
  description: "Generate and take quizzes on any topic, track your progress, and challenge yourself with adaptive difficulty.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          bebasNeue.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <AuthProvider>
              <LoginPanelProvider>
                <QuizCreationProvider>
                  <div className="relative flex min-h-screen flex-col">
                    <SlideDownLogin />
                    {children}
                  </div>
                  <CreateQuizSheet />
                  <Toaster />
                </QuizCreationProvider>
              </LoginPanelProvider>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
