
'use server';

/**
 * @fileOverview A flow that adapts quiz difficulty based on user performance.
 *
 * - adaptQuizDifficulty - A function that adapts quiz difficulty based on user performance.
 * - AdaptQuizDifficultyInput - The input type for the adaptQuizDifficulty function.
 * - AdaptQuizDifficultyOutput - The return type for the adaptQuizDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptQuizDifficultyInputSchema = z.object({
  userPerformance: z
    .number()
    .describe(
      'The users past performance in the form of a percentage. e.g. 0.75 for 75%'
    ),
  topic: z.string().describe('The topic of the quiz.'),
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The current quiz difficulty.'),
});
export type AdaptQuizDifficultyInput = z.infer<typeof AdaptQuizDifficultyInputSchema>;

const AdaptQuizDifficultyOutputSchema = z.object({
  adjustedDifficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The adapted quiz difficulty.'),
  reason: z
    .string()
    .describe('The reason for the difficulty adjustment.'),
});
export type AdaptQuizDifficultyOutput = z.infer<typeof AdaptQuizDifficultyOutputSchema>;

export async function adaptQuizDifficulty(
  input: AdaptQuizDifficultyInput
): Promise<AdaptQuizDifficultyOutput> {
  return adaptQuizDifficultyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adaptQuizDifficultyPrompt',
  input: {schema: AdaptQuizDifficultyInputSchema},
  output: {schema: AdaptQuizDifficultyOutputSchema},
  prompt: `You are an AI quiz master. You will take the current quiz topic, difficulty, and user performance, and respond with an adjusted difficulty and a short reason.

Topic: {{{topic}}}
Current Difficulty: {{{difficulty}}}
User Performance: {{{userPerformance}}}

Respond with JSON: {
  "adjustedDifficulty": "",
  "reason": ""
}

Difficulty should only ever be easy, medium, or hard.
`,
});

const adaptQuizDifficultyFlow = ai.defineFlow(
  {
    name: 'adaptQuizDifficultyFlow',
    inputSchema: AdaptQuizDifficultyInputSchema,
    outputSchema: AdaptQuizDifficultyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
