
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useRouter, useSearchParams } from "next/navigation";
import { Zap, X, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Badge } from "../ui/badge";
import { useQuizCreation } from "../quiz-creation-provider";

const questionTypes = [
  { id: 'multiple-choice', label: 'Multiple Choice' },
  { id: 'true/false', label: 'True / False' },
  { id: 'fill-in-the-blank', label: 'Fill in the Blank' },
] as const;

const formSchema = z.object({
  topic: z.string().min(2, {
    message: "Topic must be at least 2 characters.",
  }),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  numberOfQuestions: z.number().min(1).max(20),
  questionTypes: z.array(z.string()).refine((value) => value.length > 0, {
    message: "You must select at least one question type.",
  }),
});

type CreateQuizFormProps = {
  defaultTopic?: string;
  defaultType?: string;
}

function LoadingOverlay() {
    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-muted-foreground">Generating your quiz...</p>
            </div>
        </div>
    );
}

export function CreateQuizForm({ defaultTopic, defaultType }: CreateQuizFormProps) {
  const router = useRouter();
  const { setOpen } = useQuizCreation();
  const searchParams = useSearchParams();
  const [numQuestions, setNumQuestions] = useState(10);
  const [questionTypeInput, setQuestionTypeInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: defaultTopic || searchParams.get('topic') || "",
      difficulty: "medium",
      numberOfQuestions: 10,
      questionTypes: ["multiple-choice", "true/false"],
    },
  });

  useEffect(() => {
    if (defaultTopic) {
      form.setValue('topic', defaultTopic);
    }
  }, [defaultTopic, form]);

  useEffect(() => {
    if (defaultType) {
        // You can extend this logic if needed, e.g., mapping 'personality' to specific question types
    }
  }, [defaultType]);

  const selectedTypes = form.watch('questionTypes');

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const params = new URLSearchParams({
      topic: values.topic,
      difficulty: values.difficulty,
      numberOfQuestions: values.numberOfQuestions.toString(),
      questionTypes: values.questionTypes.join(','),
    });
    
    router.push(`/quiz/take?${params.toString()}`);
  }

  const handleAddQuestionType = (typeLabel: string) => {
    const matchingType = questionTypes.find(qt => qt.label.toLowerCase() === typeLabel.toLowerCase());
    if (matchingType && !selectedTypes.includes(matchingType.id)) {
      form.setValue('questionTypes', [...selectedTypes, matchingType.id]);
    }
    setQuestionTypeInput("");
    inputRef.current?.focus();
  };

  const handleRemoveQuestionType = (typeToRemove: string) => {
    form.setValue('questionTypes', selectedTypes.filter(type => type !== typeToRemove));
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddQuestionType(questionTypeInput);
    }
  };

  return (
    <>
      {isLoading && <LoadingOverlay />}
      <Card className="border-none shadow-none">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6 p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topic</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., The Roman Empire" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="difficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Difficulty</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a difficulty" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="easy">Easy</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="hard">Hard</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="numberOfQuestions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Questions: {numQuestions}</FormLabel>
                      <FormControl>
                        <Slider
                          defaultValue={[field.value]}
                          max={20}
                          min={1}
                          step={1}
                          onValueChange={(value) => {
                            field.onChange(value[0]);
                            setNumQuestions(value[0]);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="questionTypes"
                  render={() => (
                    <FormItem>
                      <FormLabel>Question Types</FormLabel>
                      <FormControl>
                        <Input
                          id="questionTypes"
                          list="questionTypes-list"
                          placeholder="Type or select a type"
                          value={questionTypeInput}
                          onChange={(e) => setQuestionTypeInput(e.target.value)}
                          onKeyDown={handleKeyDown}
                          onBlur={() => handleAddQuestionType(questionTypeInput)}
                          ref={inputRef}
                        />
                      </FormControl>
                      <datalist id="questionTypes-list">
                        {questionTypes.map((item) => (
                            <option key={item.id} value={item.label} />
                        ))}
                      </datalist>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {selectedTypes.map(type => {
                  const typeLabel = questionTypes.find(qt => qt.id === type)?.label;
                  return (
                    <Badge key={type} variant="secondary" className="pr-2">
                      {typeLabel}
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestionType(type)}
                        className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                      </button>
                    </Badge>
                  );
                })}
              </div>

            </CardContent>
            <CardFooter className="p-0 pt-6">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Zap className="mr-2 h-4 w-4" />
                )}
                Generate Quiz
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </>
  );
}
