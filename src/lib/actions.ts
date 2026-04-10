
'use server';

import { generateQuizFromTopic, GenerateQuizFromTopicInput } from '@/ai/flows/generate-quiz-from-topic';

export type QuizError =
    | { type: 'no_api_key'; message: string }
    | { type: 'rate_limit'; retryAfterSeconds: number; message: string }
    | { type: 'unknown'; message: string };

/**
 * Calls the Groq AI flow to generate a new quiz.
 * Returns the quiz on success, or throws a typed QuizError for the UI to handle.
 */
export async function createQuiz(input: GenerateQuizFromTopicInput) {
    try {
        const quiz = await generateQuizFromTopic(input);
        return quiz;
    } catch (error) {
        const errMsg = error instanceof Error ? error.message : String(error);
        console.error('Error generating quiz:', errMsg);

        if (errMsg.includes('GROQ_API_KEY is not set')) {
            const quizError: QuizError = {
                type: 'no_api_key',
                message: 'GROQ_API_KEY is missing. Please add it to your .env.local file. Get a free key at https://console.groq.com',
            };
            throw new Error(JSON.stringify(quizError));
        }

        if (errMsg.includes('429') || errMsg.includes('rate_limit') || errMsg.includes('Too Many Requests')) {
            const quizError: QuizError = {
                type: 'rate_limit',
                retryAfterSeconds: 10,
                message: 'Rate limited by Groq. Please wait a moment and try again.',
            };
            throw new Error(JSON.stringify(quizError));
        }

        const quizError: QuizError = { type: 'unknown', message: errMsg };
        throw new Error(JSON.stringify(quizError));
    }
}
