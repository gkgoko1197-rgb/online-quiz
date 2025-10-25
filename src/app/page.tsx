
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Check, CheckCircle, Lightbulb, Users, Zap, Palette, Cog, ShieldCheck, MonitorSmartphone, Presentation, Puzzle, Award, Languages, BarChart } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Categories } from "@/components/categories";
import { Faq } from "./faq/page";

const popularTopics = placeholderImages.placeholderImages.slice(0, 5);
const heroImage = placeholderImages.creepyAnimeGirl;
const scoredQuizImage = placeholderImages.scoredQuiz;
const personalityQuizImage = placeholderImages.personalityQuiz;
const happyPeopleImages = placeholderImages.happyPeople;


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full overflow-hidden bg-background">
        <div className="container mx-auto px-4 h-[60vh] md:h-[70vh] lg:h-[80vh] flex items-center">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex-1 max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline text-white">
                USE YOUR SUPER POWER
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-8">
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

      <section id="quiz-types" className="py-16 md:py-24 bg-background">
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
              <h3 className="text-2xl font-semibold mb-2">Create a Scored Quiz</h3>
              <p className="text-lg text-muted-foreground mb-4">Test skills & track learning progress</p>
              <p className="text-muted-foreground mb-6">
                Create assessments, secure exams, and practice tests with automated grading and cheating prevention. Assess knowledge, skills, understanding, retention, and learning challenges with auto-generated reports and stats.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Test knowledge, skills & cognitive ability</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Create training assessments or quizzes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Streamline & empower your hiring process</span>
                </li>
              </ul>
              <Button asChild>
                <Link href="/quiz/create">
                  Create a Scored Quiz
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="personality-quiz" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-semibold mb-2">Create a Personality Quiz</h3>
              <p className="text-lg text-muted-foreground mb-4">Assess personality & behavioral traits</p>
              <p className="text-muted-foreground mb-6">
                Analyze employees' or job candidates' personality and temperament. Ensure you hire people that fit your company culture and values and improve team management by understanding employees' leadership, communication, and conflict management styles.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Evaluate employees' or candidates' personality</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Improve culture fit & reduce turnover</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Enhance leadership & team management</span>
                </li>
              </ul>
              <Button asChild>
                <Link href="/quiz/create?type=personality">
                  Create a Personality Quiz
                </Link>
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

      <section id="job-categories" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Categories />
        </div>
      </section>

      <section id="all-in-one-features" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-2 font-headline">Everything You Need to Create Online Quizzes,</h2>
            <p className="text-xl font-bold text-center mb-8 text-primary">Exams & Assessments</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <Palette className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">Branding & Themes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Personalize your quizzes by adding a beautiful custom theme featuring your brand's logo & colors.</p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <Cog className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">Automate Scoring & Grading</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Get instant results for every quiz taker by pre-scoring your quiz questions.</p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">Secure Exams & Cheating Prevention</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Create secure exams with single sign-on and anti-cheating settings, such as proctoring, shuffling & more.</p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <MonitorSmartphone className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">Mobile & Desktop</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">ProProfs quizzes work great on any device, including computers, tablets, and smartphones.</p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <Presentation className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">LMS, Instructors & Classrooms</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Learning Management System complete with multiple instructors, online classroom & learner groups & management.</p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <Puzzle className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">Integrations & API</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Integrate with your favorite marketing tools, such as Mailchimp, Salesforce, and more.</p>
                    </CardContent>
                </Card>
                 <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <Award className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">Automated Certification</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Automatically award custom certificates featuring your logo and signature based on the score achieved.</p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <Languages className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">English, Spanish & 70+ Languages</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Train and assess your globally distributed teams in 70+ interface languages.</p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 text-primary p-2 rounded-lg w-fit">
                            <BarChart className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg pt-2">Reports & Analytics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Get in-depth AI reports and insightful statistics on question difficulty, learner behavior, etc.</p>
                    </CardContent>
                </Card>
            </div>
            <div className="text-center mt-10 flex justify-center items-center gap-4">
                <Button asChild size="sm">
                    <Link href="/quiz/create">
                        Get Started Free
                    </Link>
                </Button>
                <Button asChild variant="link" size="sm">
                    <Link href="/features">
                        View All Features <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </div>
      </section>

      <section id="customer-delight" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              We Believe Software Should Make You <span className="text-yellow-400">Happy</span>
            </h2>
            <h3 className="text-xl md:text-2xl text-muted-foreground mb-4">
              We are building a 100-year company with awesome human support
            </h3>
            <p className="text-muted-foreground">
              We are building a 100-year company with a mission to DELIGHT customers. People think we're crazy to offer phone, chat, and email support. We still do it. When it comes to awesome support & building delightful software, we go the distance - try it, and you will love it.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="relative rounded-lg overflow-hidden h-96">
                    <Image
                        src={happyPeopleImages[2].imageUrl}
                        alt={happyPeopleImages[2].description}
                        width={happyPeopleImages[2].width}
                        height={happyPeopleImages[2].height}
                        className="object-cover w-full h-full"
                        data-ai-hint={happyPeopleImages[2].imageHint}
                    />
                </div>
                <div className="relative rounded-lg overflow-hidden h-96">
                    <Image
                        src={happyPeopleImages[0].imageUrl}
                        alt={happyPeopleImages[0].description}
                        width={happyPeopleImages[0].width}
                        height={happyPeopleImages[0].height}
                        className="object-cover w-full h-full"
                        data-ai-hint={happyPeopleImages[0].imageHint}
                    />
                </div>
                <div className="relative rounded-lg overflow-hidden h-96">
                    <Image
                        src={happyPeopleImages[1].imageUrl}
                        alt={happyPeopleImages[1].description}
                        width={happyPeopleImages[1].width}
                        height={happyPeopleImages[1].height}
                        className="object-cover w-full h-full"
                        data-ai-hint={happyPeopleImages[1].imageHint}
                    />
                </div>
                <div className="relative rounded-lg overflow-hidden h-96">
                    <Image
                        src={happyPeopleImages[3].imageUrl}
                        alt={happyPeopleImages[3].description}
                        width={happyPeopleImages[3].width}
                        height={happyPeopleImages[3].height}
                        className="object-cover w-full h-full"
                        data-ai-hint={happyPeopleImages[3].imageHint}
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative rounded-lg overflow-hidden h-80">
                     <Image
                        src={happyPeopleImages[4].imageUrl}
                        alt={happyPeopleImages[4].description}
                        width={happyPeopleImages[4].width}
                        height={happyPeopleImages[4].height}
                        className="object-cover w-full h-full"
                        data-ai-hint={happyPeopleImages[4].imageHint}
                    />
                </div>
                 <div className="relative rounded-lg overflow-hidden h-80">
                    <Image
                        src={happyPeopleImages[5].imageUrl}
                        alt={happyPeopleImages[5].description}
                        width={happyPeopleImages[5].width}
                        height={happyPeopleImages[5].height}
                        className="object-cover w-full h-full"
                        data-ai-hint={happyPeopleImages[5].imageHint}
                    />
                </div>
                <div className="relative rounded-lg overflow-hidden h-80">
                     <Image
                        src={happyPeopleImages[6].imageUrl}
                        alt={happyPeopleImages[6].description}
                        width={happyPeopleImages[6].width}
                        height={happyPeopleImages[6].height}
                        className="object-cover w-full h-full"
                        data-ai-hint={happyPeopleImages[6].imageHint}
                    />
                </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Faq />
        </div>
      </section>

      <section id="popular-topics" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">Popular Topics</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {popularTopics.map((topic) => (
                <CarouselItem key={topic.id} className="md:basis-1/3 lg:basis-1/5">
                   <Link href={`/quiz/create?topic=${topic.id}`}>
                    <Card className="h-full transform transition-transform hover:-translate-y-2">
                        <CardContent className="p-4 flex flex-col items-center justify-center text-center h-48">
                            <div className="mb-4">
                                <Image
                                    src={topic.imageUrl}
                                    alt={topic.description}
                                    width={80}
                                    height={80}
                                    className="object-contain"
                                    data-ai-hint={topic.imageHint}
                                />
                            </div>
                            <p className="font-semibold text-lg capitalize">{topic.id.replace(/-/g, ' ')}</p>
                        </CardContent>
                    </Card>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
          <div className="text-center mt-12 flex justify-center items-center gap-4">
            <Button asChild>
                <Link href="/quiz/create">
                    Get Started Free
                </Link>
            </Button>
            <Button asChild variant="link">
                <Link href="/solutions">
                    View All Solutions <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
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

    
    
