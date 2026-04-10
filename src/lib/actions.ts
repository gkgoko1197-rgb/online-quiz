
'use server';

import { generateQuizFromTopic, GenerateQuizFromTopicInput } from '@/ai/flows/generate-quiz-from-topic';

/**
 * Calls the GenAI flow to generate a new quiz.
 * @param input - The quiz topic, difficulty, number of questions, and question types.
 * @returns The generated quiz data, or null on error.
 */
export async function createQuiz(input: GenerateQuizFromTopicInput) {
    const maxRetries = 3;
    let attempt = 0;

    while (attempt < maxRetries) {
        try {
            const quiz = await generateQuizFromTopic(input);
            return quiz;
        } catch (error) {
            attempt++;
            const errMsg = error instanceof Error ? error.message : String(error);
            console.error(`Error generating quiz (Attempt ${attempt}/${maxRetries}):`, errMsg);
            
            // Re-throw if we've exhausted all retries
            if (attempt >= maxRetries) {
                console.error("Error generating quiz stack:", error instanceof Error ? error.stack : "");
                throw error;
            }
            // Wait before next retry (exponential backoff: 2s, 4s)
            console.log(`Waiting ${attempt * 2} seconds before retrying due to API limits/overload...`);
            await new Promise(resolve => setTimeout(resolve, attempt * 2000));
        }
    }
}
