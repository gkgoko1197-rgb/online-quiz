
'use client';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { CreateQuizForm } from "./create-quiz-form";
import { useQuizCreation } from "../quiz-creation-provider";
import { useTranslation } from "@/hooks/use-translation";

export function CreateQuizSheet() {
  const { isOpen, setOpen, defaultTopic, defaultType } = useQuizCreation();
  const { t } = useTranslation();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full max-w-md overflow-y-auto">
        <SheetHeader className="mb-4">
          <SheetTitle className="text-2xl font-bold tracking-tight font-headline">{t('createQuiz.title')}</SheetTitle>
          <SheetDescription>
            {t('createQuiz.description')}
          </SheetDescription>
        </SheetHeader>
        <CreateQuizForm defaultTopic={defaultTopic} defaultType={defaultType} />
      </SheetContent>
    </Sheet>
  );
}
