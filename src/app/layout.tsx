import type { Metadata } from "next";
import { Bebas_Neue, Titillium_Web } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { QuizCreationProvider } from "@/components/quiz-creation-provider";
import { CreateQuizSheet } from "@/components/quiz/create-quiz-sheet";
import { UserProvider } from "@/components/user-provider";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
});

const titilliumWeb = Titillium_Web({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-titillium-web",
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
          "min-h-screen bg-background font-headline antialiased",
          bebasNeue.variable,
          titilliumWeb.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          themes={['light', 'dark', 'theme-romantic', 'theme-oceanic', 'theme-forest']}
        >
          <LanguageProvider>
            <UserProvider>
              <QuizCreationProvider>
                <div className="relative flex min-h-screen flex-col">
                  {children}
                </div>
                <CreateQuizSheet />
                <Toaster />
              </QuizCreationProvider>
            </UserProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
