
'use server';

import { generateQuizFromTopic, GenerateQuizFromTopicInput } from '@/ai/flows/generate-quiz-from-topic';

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
