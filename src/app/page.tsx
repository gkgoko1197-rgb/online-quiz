
'use client';

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";
import { Categories } from "@/components/categories";
import { Faq } from "./faq/page";
import { Footer } from "@/components/footer";
import { features } from "@/lib/features";
import { Dialog, DialogContent, DialogDescription as DialogDescriptionComponent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useTranslation } from "@/hooks/use-translation";
import { useQuizCreation } from "@/components/quiz-creation-provider";
import { Header } from "@/components/header";
import { useAuth } from "@/hooks/use-auth";
import { LoginForm } from "@/components/auth/login-form";

const heroImage = placeholderImages.creepyAnimeGirl;
const scoredQuizImage = placeholderImages.scoredQuiz;
const personalityQuizImage = placeholderImages.personalityQuiz;

export default function Home() {
  const { t } = useTranslation();
  const { setOpen } = useQuizCreation();
  const { isLoggedIn } = useAuth();

  const renderFeatureContent = (slug: string) => {
    switch (slug) {
      case 'branding':
        return (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Choose a Theme</DialogTitle>
            </DialogHeader>
            <ThemeSwitcher />
          </DialogContent>
        );
      case 'languages':
        return (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Change Language</DialogTitle>
              <DialogDescriptionComponent>Select your preferred language for the interface.</DialogDescriptionComponent>
            </DialogHeader>
            <LanguageSwitcher />
          </DialogContent>
        );
      default:
        const feature = features.find(f => f.slug === slug);
        return (
           <DialogContent>
            <DialogHeader>
              <DialogTitle>{feature?.title}</DialogTitle>
              <DialogDescriptionComponent>{feature?.description}</DialogDescriptionComponent>
            </DialogHeader>
            <div className="py-4">
                <p>This is a placeholder for the {feature?.title} feature. More interactive content can be added here!</p>
            </div>
          </DialogContent>
        )
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>

      {isLoggedIn === false && (
          <section className="w-full py-12 bg-muted/20">
            <div className="container mx-auto max-w-md">
                <Card>
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
                        <CardDescription>Please enter your details to sign in.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <LoginForm />
                    </CardContent>
                </Card>
            </div>
          </section>
      )}


      <section className="relative w-full overflow-hidden bg-black">
        <div className="container mx-auto px-4 h-[calc(50vh+200px)] flex items-center">
          <div className="grid md:grid-cols-2 gap-8 items-center" style={{ marginTop: "0%", padding: '0' }}>
            <div className="flex-1 max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-white">
                {t('hero.title')}
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-8">
                {t('hero.subtitle')}
              </p>
              <div className="flex gap-4">
                <Button onClick={() => setOpen(true)} size="lg" variant="secondary" className="bg-yellow-400 hover:bg-yellow-500 text-black">
                  {t('hero.cta')} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="hidden md:flex justify-center items-center pt-[100px]">
                <div className="relative" style={{ maskImage: 'radial-gradient(circle, black 60%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 100%)' }}>
                    <Image
                      src={heroImage.imageUrl}
                      alt={heroImage.description}
                      width={600}
                      height={588}
                      className="object-cover"
                      data-ai-hint={heroImage.imageHint}
                    />
                </div>
            </div>
          </div>
        </div>
      </section>

      <section id="quiz-types" className="py-16 md:py-24 bg-background" style={{ marginTop: '0%' }}>
        <div className="container mx-auto px-4">
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:col-span-1 p-8 rounded-lg" style={{ maskImage: 'radial-gradient(circle, black 80%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 80%, transparent 100%)' }}>
              <Image 
                src={scoredQuizImage.imageUrl}
                alt={scoredQuizImage.description}
                width={600}
                height={400}
                className="rounded-lg object-cover"
                data-ai-hint={scoredQuizImage.imageHint}
              />
            </div>
            <div className="md:col-span-1">
              <h3 className="text-2xl font-semibold mb-2 font-headline">{t('scoredQuiz.title')}</h3>
              <p className="text-lg text-muted-foreground mb-4">{t('scoredQuiz.subtitle')}</p>
              <p className="text-muted-foreground mb-6">
                {t('scoredQuiz.description')}
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>{t('scoredQuiz.benefit1')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>{t('scoredQuiz.benefit2')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>{t('scoredQuiz.benefit3')}</span>
                </li>
              </ul>
              <Button onClick={() => setOpen(true)}>
                {t('scoredQuiz.cta')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="personality-quiz" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-semibold mb-2 font-headline">{t('personalityQuiz.title')}</h3>
              <p className="text-lg text-muted-foreground mb-4">{t('personalityQuiz.subtitle')}</p>
              <p className="text-muted-foreground mb-6">
                {t('personalityQuiz.description')}
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>{t('personalityQuiz.benefit1')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>{t('personalityQuiz.benefit2')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>{t('personalityQuiz.benefit3')}</span>
                </li>
              </ul>
               <Button onClick={() => setOpen(true, 'personality')}>
                  {t('personalityQuiz.cta')}
                </Button>
            </div>
            <div className="order-1 md:order-2 p-8 rounded-lg" style={{ maskImage: 'radial-gradient(circle, black 80%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 80%, transparent 100%)' }}>
              <Image 
                src={personalityQuizImage.imageUrl}
                alt={personalityQuizImage.description}
                width={600}
                height={400}
                className="rounded-lg object-cover"
                data-ai-hint={personalityQuizImage.imageHint}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="job-categories" className="py-16 md:py-24 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <Categories />
        </div>
      </section>

      <section id="all-in-one-features" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-2 font-headline">{t('allInOne.title')}</h2>
            <p className="text-xl font-bold text-center mb-8 text-primary font-headline">{t('allInOne.subtitle')}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature) => (
                    <Dialog key={feature.slug}>
                      <DialogTrigger asChild>
                        <Card className="text-center h-full hover:bg-accent transition-colors cursor-pointer flex flex-col">
                          <CardHeader className="flex-grow">
                              <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                                <feature.icon className="h-6 w-6" />
                              </div>
                              <CardTitle className="text-lg pt-2 font-headline">{t(`features.${feature.slug}.title`)}</CardTitle>
                          </CardHeader>
                          <CardContent>
                              <p className="text-muted-foreground text-sm">{t(`features.${feature.slug}.description`)}</p>
                          </CardContent>
                        </Card>
                      </DialogTrigger>
                      {renderFeatureContent(feature.slug)}
                    </Dialog>
                  )
                )}
              </div>
            <div className="text-center mt-10 flex justify-center items-center gap-4">
                <Button onClick={() => setOpen(true)} size="sm">
                    {t('allInOne.ctaFree')}
                </Button>
            </div>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Faq />
        </div>
      </section>

      <section id="features" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2 font-headline">AI-Powered Generation</h3>
              <p className="text-muted-foreground text-sm">Generate unique quizzes on any subject in seconds.</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2 font-headline">Adaptive Difficulty</h3>
              <p className="text-muted-foreground text-sm">The quiz adjusts to your skill level for a perfect challenge.</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2 font-headline">Progress Tracking</h3>
              <p className="text-muted-foreground text-sm">Monitor your scores and see your knowledge grow over time.</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2 font-headline">Multiple Question Types</h3>
              <p className="text-muted-foreground text-sm">Engage with various formats like multiple choice and true/false.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <section className="py-8 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 font-headline">{t('finalCta.title')}</h2>
          <p className="text-lg mb-8 opacity-80">{t('finalCta.subtitle')}</p>
          <Button onClick={() => setOpen(true)} size="lg" variant="secondary" className="bg-yellow-400 hover:bg-yellow-500 text-black">
            {t('finalCta.cta')}
          </Button>
        </div>
      </section>
      </main>
    </div>
  );
}

    