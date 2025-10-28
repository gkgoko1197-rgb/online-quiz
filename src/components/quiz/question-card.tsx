
'use client';

import type { Question, UserAnswer } from "@/lib/types";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, memo } from "react";
import { useTranslation } from "@/hooks/use-translation";

type QuestionCardProps = {
  question: Question;
  onAnswer: (answer: string) => void;
  isAnswered: boolean;
  selectedAnswer: string | null;
  userAnswer: UserAnswer | undefined;
};

function QuestionCardComponent({ question, onAnswer, isAnswered, selectedAnswer, userAnswer }: QuestionCardProps) {
  const [fillInBlankAnswer, setFillInBlankAnswer] = useState('');
  const { t } = useTranslation();

  const renderAnswers = () => {
    switch (question.type) {
      case 'multiple-choice':
      case 'true/false':
        return (
          <RadioGroup
            onValueChange={(value) => onAnswer(value)}
            disabled={isAnswered}
            value={selectedAnswer ?? ''}
          >
            {question.answers.map((answer, index) => {
              const isCorrect = answer.toLowerCase() === question.correctAnswer.toLowerCase();
              const isSelected = selectedAnswer?.toLowerCase() === answer.toLowerCase();
              
              return (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={answer} id={`q${index}`} />
                  <Label
                    htmlFor={`q${index}`}
                    className={cn(
                      "flex-1 p-3 rounded-md border-2 border-transparent transition-all cursor-pointer",
                      "hover:border-primary/50",
                      isSelected && "border-primary",
                      isAnswered && isCorrect && "bg-green-100 dark:bg-green-900/30 border-green-400",
                      isAnswered && isSelected && !isCorrect && "bg-red-100 dark:bg-red-900/30 border-red-400"
                    )}
                  >
                    {answer}
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        );
      case 'fill-in-the-blank':
        return (
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (fillInBlankAnswer.trim()) onAnswer(fillInBlankAnswer.trim());
            }}
          >
            <Input
              type="text"
              placeholder={t('questionCard.fillInBlank.placeholder')}
              value={fillInBlankAnswer}
              onChange={(e) => setFillInBlankAnswer(e.target.value)}
              disabled={isAnswered}
            />
            <Button type="submit" disabled={isAnswered || !fillInBlankAnswer.trim()}>
              {t('questionCard.fillInBlank.submit')}
            </Button>
          </form>
        );
      default:
        return <div>{t('questionCard.unsupported')}</div>;
    }
  };

  return <div className="space-y-4">{renderAnswers()}</div>;
}

export const QuestionCard = memo(QuestionCardComponent);
