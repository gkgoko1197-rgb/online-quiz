
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Header } from '@/components/header';

const faqItems = [
  {
    question: 'How do I get started with Quiz Maker?',
    answer:
      "The fastest way to create a quiz with QuizMe is asking our AI to do it for you. Alternatively, you can pick a vetted, ready-to-use quiz from our library featuring 100,000+ scored & personality quizzes and hundreds of professionally designed skill assessments. Once you've chosen a quiz, you can customize it to suit your requirements by adding or deleting questions, personalizing the look & feel, and configuring quiz settings. With our online quiz generator, you can also create your own quizzes from scratch using a massive question bank with over a million ready questions.",
  },
  {
    question: 'How do I secure my quizzes and exams?',
    answer:
      'You can create secure quizzes and exams using a variety of features, including password protection, time limits, and question randomization. We also offer advanced proctoring options to ensure the integrity of your assessments.',
  },
  {
    question: 'What kind of customer support and training is provided with QuizMe?',
    answer:
      'We offer comprehensive customer support through email, live chat, and phone. Additionally, we provide extensive documentation, video tutorials, and webinars to help you get the most out of QuizMe. For enterprise customers, we also offer dedicated account managers and personalized training sessions.',
  },
];

export function Faq() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 font-headline">
        Frequently Asked Questions
      </h2>
      <Accordion type="single" collapsible className="w-full">
        {faqItems.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export default function FAQPage() {
    return (
        <>
            <Header />
            <main className="container mx-auto py-12">
                <Faq />
            </main>
        </>
    )
}
