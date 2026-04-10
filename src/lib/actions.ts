
'use server';

import { generateQuizFromTopic, GenerateQuizFromTopicInput } from '@/ai/flows/generate-quiz-from-topic';

/**
 * Parses the suggested retry delay (in seconds) from a Google API rate limit error message.
 * e.g. "Please retry in 49.96s" => 50
 */
function parseRetrySeconds(errMsg: string): number {
    const match = errMsg.match(/Please retry in (\d+(\.\d+)?)s/);
    return match ? Math.ceil(parseFloat(match[1])) : 60;
}

export type QuizError =
    | { type: 'rate_limit'; retryAfterSeconds: number; message: string }
    | { type: 'overload'; message: string }
    | { type: 'unknown'; message: string };

/**
 * Calls the GenAI flow to generate a new quiz.
 * Returns the quiz on success, or throws a typed QuizError for the UI to handle.
 */
export async function createQuiz(input: GenerateQuizFromTopicInput) {
    try {
        const quiz = await generateQuizFromTopic(input);
        return quiz;
    } catch (error) {
        const errMsg = error instanceof Error ? error.message : String(error);
        console.error('Error generating quiz:', errMsg);

        if (errMsg.includes('429') || errMsg.includes('Too Many Requests') || errMsg.includes('Quota exceeded')) {
            const retryAfterSeconds = parseRetrySeconds(errMsg);
            const quizError: QuizError = {
                type: 'rate_limit',
                retryAfterSeconds,
                message: `The AI is rate limited. Please wait ${retryAfterSeconds} seconds and try again.`,
            };
            throw new Error(JSON.stringify(quizError));
        }

        if (errMsg.includes('503') || errMsg.includes('Service Unavailable') || errMsg.includes('high demand')) {
            const quizError: QuizError = {
                type: 'overload',
                message: 'The AI model is temporarily overloaded. Please try again in a moment.',
            };
            throw new Error(JSON.stringify(quizError));
        }

        const quizError: QuizError = { type: 'unknown', message: errMsg };
        throw new Error(JSON.stringify(quizError));
    }
}
