'use server';

/**
 * @fileOverview Generates a quiz based on a specified topic, difficulty, and question types.
 *
 * - generateQuizFromTopic - A function that generates a quiz.
 * - GenerateQuizFromTopicInput - The input type for the generateQuizFromTopic function.
 * - GenerateQuizFromTopicOutput - The return type for the generateQuizFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizFromTopicInputSchema = z.object({
  topic: z.string().describe('The topic for the quiz.'),
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The difficulty level of the quiz.'),
  questionTypes:
    z.array(z.enum(['multiple-choice', 'true/false', 'fill-in-the-blank']))
      .describe('The types of questions to include in the quiz.'),
  numberOfQuestions: z
    .number()
    .min(1)
    .max(20)
    .default(10)
    .describe('The number of questions to generate for the quiz.'),
});
export type GenerateQuizFromTopicInput = z.infer<typeof GenerateQuizFromTopicInputSchema>;

const GenerateQuizFromTopicOutputSchema = z.object({
  quiz: z.array(
    z.object({
      question: z.string().describe('The text of the question.'),
      type: z.enum(['multiple-choice', 'true/false', 'fill-in-the-blank']).describe('The type of question.'),
      answers: z.array(z.string()).describe('The possible answers for the question.'),
      correctAnswer: z.string().describe('The correct answer for the question.'),
    })
  ).describe('The generated quiz questions and answers.'),
});
export type GenerateQuizFromTopicOutput = z.infer<typeof GenerateQuizFromTopicOutputSchema>;

export async function generateQuizFromTopic(
  input: GenerateQuizFromTopicInput
): Promise<GenerateQuizFromTopicOutput> {
  return generateQuizFromTopicFlow(input);
}

const quizPrompt = ai.definePrompt({
  name: 'quizPrompt',
  input: {schema: GenerateQuizFromTopicInputSchema},
  output: {schema: GenerateQuizFromTopicOutputSchema},
  prompt: `You are a quiz generator. Generate a quiz on the topic of {{topic}} with {{numberOfQuestions}} questions.

The difficulty level is {{difficulty}}. Include the following question types: {{questionTypes}}.

Ensure that each question has a correct answer and a set of possible answers. Structure the output as a JSON object. Make sure the keys of the objects are 'question', 'type', 'answers', and 'correctAnswer'. Make sure that the question types specified in the input are respected.

Output:`,
});

const generateQuizFromTopicFlow = ai.defineFlow(
  {
    name: 'generateQuizFromTopicFlow',
    inputSchema: GenerateQuizFromTopicInputSchema,
    outputSchema: GenerateQuizFromTopicOutputSchema,
  },
  async input => {
    const {output} = await quizPrompt(input);
    return output!;
  }
);
