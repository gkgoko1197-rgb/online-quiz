'use server';

import { adaptQuizDifficulty, AdaptQuizDifficultyInput } from '@/ai/flows/adapt-quiz-difficulty';
import { generateQuizFromTopic, GenerateQuizFromTopicInput } from '@/ai/flows/generate-quiz-from-topic';

/**
 * Calls the GenAI flow to get an adapted quiz difficulty based on user performance.
 * @param input - The user's performance, topic, and current difficulty.
 * @returns The adapted difficulty and the reason for the change, or null on error.
 */
export async function getAdaptiveDifficulty(input: AdaptQuizDifficultyInput) {
  try {
    const result = await adaptQuizDifficulty(input);
    return result;
  } catch (error) {
    console.error("Error adapting quiz difficulty:", error);
    // Re-throwing the error to be handled by the caller or a global error boundary
    throw error;
  }
}

/**
 * Calls the GenAI flow to generate a new quiz.
 * @param input - The quiz topic, difficulty, number of questions, and question types.
 * @returns The generated quiz data, or null on error.
 */
export async function createQuiz(input: GenerateQuizFromTopicInput) {
    try {
        const quiz = await generateQuizFromTopic(input);
        return quiz;
    } catch (error) {
        console.error("Error generating quiz:", error);
        // Re-throwing the error to be handled by the caller or a global error boundary
        throw error;
    }
}
