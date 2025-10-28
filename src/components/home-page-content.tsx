
'use client';

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Check, Star } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";
import { Categories } from "@/components/categories";
import { Faq } from "@/app/faq/page";
import { Footer } from "@/components/footer";
import { features } from "@/lib/features";
import { Dialog, DialogContent, DialogDescription as DialogDescriptionComponent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useTranslation } from "@/hooks/use-translation";
import { useQuizCreation } from "@/components/quiz-creation-provider";
import { Header } from "@/components/header";

const heroImage = placeholderImages.hero;
const scoredQuizImage = placeholderImages.scoredQuiz;
const personalityQuizImage = placeholderImages.personalityQuiz;
const testimonials = placeholderImages.happyPeople;

export function HomePageContent() {
  const { t } = useTranslation();
  const { setOpen } = useQuizCreation();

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
              <DialogTitle>{t('languageSwitcher.title')}</DialogTitle>
              <DialogDescriptionComponent>{t('languageSwitcher.description')}</DialogDescriptionComponent>
            </DialogHeader>
            <LanguageSwitcher />
          </DialogContent>
        );
      default:
        const feature = features.find(f => f.slug === slug);
        return (
           <DialogContent>
            <DialogHeader>
              <DialogTitle>{t(`features.${feature?.slug}.title`)}</DialogTitle>
              <DialogDescriptionComponent>{t(`features.${feature?.slug}.description`)}</DialogDescriptionComponent>
            </DialogHeader>
            <div className="py-4">
                <p>This is a placeholder for the {t(`features.${feature?.slug}.title`)} feature. More interactive content can be added here!</p>
            </div>
          </DialogContent>
        )
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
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

      <section id="testimonials" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2 font-headline">Loved by learners everywhere</h2>
          <p className="text-xl text-center mb-12 text-muted-foreground">See what our users are saying about QuizMe.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <Card key={testimonial.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.imageUrl}
                      alt={testimonial.description}
                      width={56}
                      height={56}
                      className="rounded-full object-cover"
                      data-ai-hint={testimonial.imageHint}
                    />
                    <div>
                      <CardTitle className="text-base">User #{index + 1}</CardTitle>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">"This is the best quiz application I have ever used. It's so easy to create and share quizzes with my friends. The adaptive difficulty is a game-changer!"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <Faq />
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
