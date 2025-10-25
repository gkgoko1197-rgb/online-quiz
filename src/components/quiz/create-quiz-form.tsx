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
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter, useSearchParams } from "next/navigation";
import { Zap } from "lucide-react";
import { useState } from "react";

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
  questionTypes: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You must select at least one question type.",
  }),
});

export function CreateQuizForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [numQuestions, setNumQuestions] = useState(10);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: searchParams.get('topic') || "",
      difficulty: "medium",
      numberOfQuestions: 10,
      questionTypes: ["multiple-choice", "true/false"],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const params = new URLSearchParams({
      topic: values.topic,
      difficulty: values.difficulty,
      numberOfQuestions: values.numberOfQuestions.toString(),
      questionTypes: values.questionTypes.join(','),
    });
    
    router.push(`/quiz/take?${params.toString()}`);
  }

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

            <FormField
              control={form.control}
              name="questionTypes"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel>Question Types</FormLabel>
                    <FormDescription>
                      Select the types of questions to include.
                    </FormDescription>
                  </div>
                  {questionTypes.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="questionTypes"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={item.id}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(item.id)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, item.id])
                                    : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== item.id
                                      )
                                    );
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {item.label}
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              <Zap className="mr-2 h-4 w-4" />
              Generate Quiz
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
