
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Header } from '@/components/header';
import { useTranslation } from '@/hooks/use-translation';

export function Faq() {
  const { t } = useTranslation();
  const faqItems = t('faq.items');

  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 font-headline">
        {t('faq.title')}
      </h2>
      <Accordion type="single" collapsible className="w-full">
        {Array.isArray(faqItems) && faqItems.map((item: any, index: number) => (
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
