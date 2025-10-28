
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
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
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter, useSearchParams } from "next/navigation";
import { Zap, X } from "lucide-react";
import { useState, useRef } from "react";
import { Badge } from "../ui/badge";

const questionTypes = [
  { id: 'multiple-choice', label: 'Multiple Choice' },
  { id: 'true/false', label: 'True / False' },
  { id: 'fill-in-the-blank', label: 'Fill in the Blank' },
] as const;

type QuestionType = typeof questionTypes[number]['id'];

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

export function CreateQuizForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [numQuestions, setNumQuestions] = useState(10);
  const [questionTypeInput, setQuestionTypeInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: searchParams.get('topic') || "",
      difficulty: "medium",
      numberOfQuestions: 10,
      questionTypes: ["multiple-choice", "true/false"],
    },
  });

  const selectedTypes = form.watch('questionTypes');

  function onSubmit(values: z.infer<typeof formSchema>) {
    const params = new URLSearchParams({
      topic: values.topic,
      difficulty: values.difficulty,
      numberOfQuestions: values.numberOfQuestions.toString(),
      questionTypes: values.questionTypes.join(','),
    });
    
    router.push(`/quiz/take?${params.toString()}`);
  }

  const handleAddQuestionType = (type: QuestionType) => {
    if (type && !selectedTypes.includes(type)) {
      form.setValue('questionTypes', [...selectedTypes, type]);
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
      const matchingType = questionTypes.find(qt => qt.label.toLowerCase() === questionTypeInput.toLowerCase());
      if (matchingType) {
        handleAddQuestionType(matchingType.id);
      }
    }
  };

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Quiz Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., The Roman Empire" {...field} />
                  </FormControl>
                  <FormDescription>
                    This is the subject your quiz will be about.
                  </FormDescription>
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
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" className="w-full">
              <Zap className="mr-2 h-4 w-4" />
              Generate Quiz
            </Button>
            
            <FormField
              control={form.control}
              name="questionTypes"
              render={() => (
                <FormItem className="w-full">
                  <FormLabel>Question Types</FormLabel>
                   <div className="flex flex-wrap gap-2 mb-2">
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
                  <FormControl>
                    <>
                      <Input
                        id="questionTypes"
                        list="questionTypes-list"
                        placeholder="Type or select a question type"
                        value={questionTypeInput}
                        onChange={(e) => setQuestionTypeInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        ref={inputRef}
                      />
                      <datalist id="questionTypes-list">
                        {questionTypes.map((item) => (
                           <option key={item.id} value={item.label} />
                        ))}
                      </datalist>
                    </>
                  </FormControl>
                   <FormDescription>
                      Select the types of questions to include.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
