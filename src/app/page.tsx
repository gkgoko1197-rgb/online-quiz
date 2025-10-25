import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardFooter, CardHeader } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";

const popularTopics = placeholderImages.placeholderImages.slice(0, 3);
const heroImage = placeholderImages.superhero;

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative bg-background text-foreground h-[60vh] md:h-[70vh] flex items-center justify-center text-center">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover z-0"
          data-ai-hint={heroImage.imageHint}
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline text-white">
              What's Your Marketing Superpower?
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8">
              Discover Your Marketing Strengths and Maximize Your Business Growth
            </p>
            <Button asChild size="lg" variant="primary">
              <Link href="/quiz/create">
                Start Now <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white text-gray-800">
        <div className="container mx-auto px-4 text-center max-w-3xl">
            <p className="text-lg md:text-xl">
                Marketing can feel overwhelming, but everyone has a superpower. Take this fun, insightful quiz to reveal your Marketing Superpower and get personalized advice to optimize your strategy.
            </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-100">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline text-gray-800">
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
                <CardFooter className="p-6 pt-0">
                    <Button asChild className="w-full" variant="secondary">
                    <Link href={`/quiz/create?topic=${topic.id}`}>
                        Start Quiz
                    </Link>
                    </Button>
                </CardFooter>
                </Card>
            ))}
            </div>
        </div>
      </section>
    </div>
  );
}
