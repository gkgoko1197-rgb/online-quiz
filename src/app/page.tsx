
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card";
import { ArrowRight, CheckCircle } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";

const popularTopics = placeholderImages.placeholderImages.slice(0, 3);

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-background text-foreground py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-start text-left">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-headline">
                Learn Something New, Go One Better
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Generate quizzes on any topic and challenge yourself with adaptive difficulty. Track your progress and become a master of all subjects.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg">
                  <Link href="/quiz/create">
                    Start a Quiz
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/profile">
                    View Your Profile
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6">
                <Card className="border-primary/50 shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">QuizMe Features</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3 text-muted-foreground">
                            <li className="flex items-center gap-2"><CheckCircle className="text-primary h-5 w-5" /> AI-Powered Quiz Generation</li>
                            <li className="flex items-center gap-2"><CheckCircle className="text-primary h-5 w-5" /> Adaptive Difficulty</li>
                            <li className="flex items-center gap-2"><CheckCircle className="text-primary h-5 w-5" /> Multiple Question Types</li>
                            <li className="flex items-center gap-2"><CheckCircle className="text-primary h-5 w-5" /> Performance Tracking</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 font-headline">
                Explore Popular Topics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularTopics.map((topic) => (
                <Card key={topic.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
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
                <CardContent className="p-6 flex-grow">
                    <CardTitle className="capitalize font-headline text-xl mb-2">{topic.id}</CardTitle>
                    <p className="text-muted-foreground text-sm">Start a quiz on this popular topic and test your knowledge.</p>
                </CardContent>
                <div className="p-6 pt-0">
                    <Button asChild className="w-full" variant="outline">
                        <Link href={`/quiz/create?topic=${topic.id}`}>
                            Start Quiz <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </div>
                </Card>
            ))}
            </div>
        </div>
      </section>
    </div>
  );
}
