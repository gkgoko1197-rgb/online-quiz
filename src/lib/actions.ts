
'use server';

import { generateQuizFromTopic, GenerateQuizFromTopicInput } from '@/ai/flows/generate-quiz-from-topic';

/**
 * Parses the suggested retry delay (in ms) from a Google API rate limit error message.
 * e.g. "Please retry in 49.96s" => 50000ms
 */
function parseRetryDelay(errMsg: string): number {
    const match = errMsg.match(/Please retry in (\d+(\.\d+)?)s/);
    if (match) {
        const seconds = parseFloat(match[1]);
        return Math.ceil(seconds) * 1000;
    }
    return 0;
}

/**
 * Calls the GenAI flow to generate a new quiz.
 * Retries automatically on 503 (overload) with exponential backoff.
 * Respects the retry delay from 429 (quota) errors.
 * @param input - The quiz topic, difficulty, number of questions, and question types.
 * @returns The generated quiz data, or null on error.
 */
export async function createQuiz(input: GenerateQuizFromTopicInput) {
    const maxRetries = 4;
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
                console.error("Exhausted all retries. Final error stack:", error instanceof Error ? error.stack : "");
                throw error;
            }

            // Check if this is a hard quota error (429) - respect the suggested retry delay
            if (errMsg.includes('429') || errMsg.includes('Too Many Requests') || errMsg.includes('Quota exceeded')) {
                const retryDelay = parseRetryDelay(errMsg);
                const waitMs = retryDelay > 0 ? retryDelay + 2000 : 65000; // add 2s buffer or default 65s
                console.log(`Rate limited (429). Waiting ${waitMs / 1000}s before retry ${attempt + 1}/${maxRetries}...`);
                await new Promise(resolve => setTimeout(resolve, waitMs));
            } else {
                // 503 overload - use exponential backoff (10s, 20s, 40s)
                const waitMs = Math.pow(2, attempt) * 5000;
                console.log(`Overloaded (503). Waiting ${waitMs / 1000}s before retry ${attempt + 1}/${maxRetries}...`);
                await new Promise(resolve => setTimeout(resolve, waitMs));
            }
        }
    }
}
