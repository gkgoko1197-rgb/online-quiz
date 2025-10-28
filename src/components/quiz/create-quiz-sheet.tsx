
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

export function CreateQuizSheet() {
  const { isOpen, setOpen, defaultTopic, defaultType } = useQuizCreation();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full max-w-md overflow-y-auto">
        <SheetHeader className="mb-4">
          <SheetTitle className="text-2xl font-bold tracking-tight font-headline">Create a New Quiz</SheetTitle>
          <SheetDescription>
            Tell us what you want to learn, and we'll generate a quiz just for you.
          </SheetDescription>
        </SheetHeader>
        <CreateQuizForm defaultTopic={defaultTopic} defaultType={defaultType} />
      </SheetContent>
    </Sheet>
  );
}
