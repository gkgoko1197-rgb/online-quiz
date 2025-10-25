import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BrainCircuit } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";

const popularTopics = placeholderImages.placeholderImages.slice(0, 3);

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <section className="text-center py-12 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
            <BrainCircuit className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline">
            Welcome to QuizMe
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Your ultimate companion for creating, taking, and mastering quizzes on any topic imaginable.
          </p>
          <Button asChild size="lg">
            <Link href="/quiz/create">
              Create Your First Quiz <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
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
              <CardFooter className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link href={`/quiz/create?topic=${topic.id}`}>
                    Start Quiz
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
