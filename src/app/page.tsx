import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";

const popularTopics = placeholderImages.placeholderImages.slice(0, 3);

export default function Home() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline text-white">
                What's Your Superpower?
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8">
                Discover Your Strengths and Maximize Your Potential.
              </p>
              <Button asChild size="lg" variant="accent">
                <Link href="/quiz/create">
                  Start Now
                </Link>
              </Button>
            </div>
            <div className="relative h-64 md:h-96">
                <Image
                    src="https://picsum.photos/seed/superhero/600/400"
                    alt="Superhero character"
                    fill
                    className="object-contain"
                    data-ai-hint="superhero character"
                />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
          <section className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-lg text-muted-foreground">
              Quizzes can feel overwhelming, but everyone has a superpower. Take this fun, insightful quiz to reveal your Superpower and get personalized advice to optimize your strategy.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">
              Explore Popular Topics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularTopics.map((topic) => (
                <Card key={topic.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                      <Image
                        src={topic.imageUrl}
                        alt={topic.description}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                        data-ai-hint={topic.imageHint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow p-6">
                    <CardTitle className="capitalize font-headline">{topic.id}</CardTitle>
                  </CardContent>
                  <CardHeader className="p-6 pt-0">
                    <Button asChild className="w-full" variant="secondary">
                      <Link href={`/quiz/create?topic=${topic.id}`}>
                        Start Quiz
                      </Link>
                    </Button>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>
      </div>
    </>
  );
}
