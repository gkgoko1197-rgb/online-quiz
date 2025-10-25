
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Lightbulb, Users, Zap } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const popularTopics = placeholderImages.placeholderImages.slice(0, 3);

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline">
                USE YOUR SUPER POWER
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
                Sharpen your mind — it’s quiz time!
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg" variant="secondary" className="bg-yellow-400 hover:bg-yellow-500 text-black">
                  <Link href="/quiz/create">
                    Start Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center h-[500px] w-full overflow-hidden">
               <div className="w-[340px] h-[500px] overflow-hidden rounded-2xl">
                <iframe 
                  src="https://assets.pinterest.com/ext/embed.html?id=186195765840000671" 
                  height="600" 
                  width="340" 
                  frameBorder="0" 
                  scrolling="no"
                  className="w-full h-full"
                  style={{transform: 'translateY(-50px)'}}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card>
              <CardHeader>
                <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full w-fit">
                  <Lightbulb className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-xl font-semibold mb-2">1. Choose a Topic</h3>
                <p className="text-muted-foreground">Select from a wide variety of topics or create your own custom quiz.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full w-fit">
                  <Zap className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-xl font-semibold mb-2">2. Take the Quiz</h3>
                <p className="text-muted-foreground">Answer questions and challenge your knowledge with adaptive difficulty.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full w-fit">
                  <CheckCircle className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-xl font-semibold mb-2">3. See Your Results</h3>
                <p className="text-muted-foreground">Get instant feedback, track your progress, and see where you can improve.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">AI-Powered Generation</h3>
              <p className="text-muted-foreground text-sm">Generate unique quizzes on any subject in seconds.</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Adaptive Difficulty</h3>
              <p className="text-muted-foreground text-sm">The quiz adjusts to your skill level for a perfect challenge.</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Progress Tracking</h3>
              <p className="text-muted-foreground text-sm">Monitor your scores and see your knowledge grow over time.</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Multiple Question Types</h3>
              <p className="text-muted-foreground text-sm">Engage with various formats like multiple choice and true/false.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">"QuizMe has transformed the way I study. The adaptive quizzes keep me on my toes!"</p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="https://picsum.photos/seed/user1/40/40" alt="User 1" />
                    <AvatarFallback>U1</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Sarah J.</p>
                    <p className="text-sm text-muted-foreground">Student</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">"An amazing tool for lifelong learners. I've learned so much on so many different topics."</p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="https://picsum.photos/seed/user2/40/40" alt="User 2" />
                    <AvatarFallback>U2</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Mike T.</p>
                    <p className="text-sm text-muted-foreground">Teacher</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">"I use it to create fun quizzes for my family and friends. It's a huge hit!"</p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="https://picsum.photos/seed/user3/40/40" alt="User 3" />
                    <AvatarFallback>U3</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Chloe L.</p>
                    <p className="text-sm text-muted-foreground">Quiz Enthusiast</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 font-headline">Ready to Test Your Knowledge?</h2>
          <p className="text-lg mb-8">Create your first quiz and start your learning adventure today.</p>
          <Button asChild size="lg" variant="secondary" className="bg-yellow-400 hover:bg-yellow-500 text-black">
            <Link href="/quiz/create">
              Get Started for Free
            </Link>
          </Button>
        </div>
      </section>

    </div>
  );
}
