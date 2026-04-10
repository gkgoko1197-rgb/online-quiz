'use server';

/**
 * @fileOverview Generates a quiz based on a specified topic, difficulty, and question types.
 * Uses Groq API (free, very fast) instead of Google Gemini.
 *
 * - generateQuizFromTopic - A function that generates a quiz.
 * - GenerateQuizFromTopicInput - The input type for the generateQuizFromTopic function.
 * - GenerateQuizFromTopicOutput - The return type for the generateQuizFromTopic function.
 */

export type GenerateQuizFromTopicInput = {
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionTypes: ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[];
  numberOfQuestions: number;
};

export type QuizQuestion = {
  question: string;
  type: 'multiple-choice' | 'true/false' | 'fill-in-the-blank';
  answers: string[];
  correctAnswer: string;
};

export type GenerateQuizFromTopicOutput = {
  quiz: QuizQuestion[];
};

export async function generateQuizFromTopic(
  input: GenerateQuizFromTopicInput
): Promise<GenerateQuizFromTopicOutput> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not set. Please add it to your .env.local file. Get a free key at https://console.groq.com');
  }

  const prompt = `You are a quiz generator. Generate a quiz on the topic of "${input.topic}" with exactly ${input.numberOfQuestions} questions.

Difficulty level: ${input.difficulty}
Question types to use: ${input.questionTypes.join(', ')}

Rules:
- For "multiple-choice": provide exactly 4 answers options
- For "true/false": provide exactly 2 answer options: ["True", "False"]
- For "fill-in-the-blank": provide exactly 4 possible answers including the correct one
- The "correctAnswer" must exactly match one of the items in the "answers" array

Return ONLY a valid JSON object (no markdown, no explanation) in this exact format:
{
  "quiz": [
    {
      "question": "...",
      "type": "multiple-choice",
      "answers": ["A", "B", "C", "D"],
      "correctAnswer": "A"
    }
  ]
}`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Groq API error [${response.status}]: ${errorText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('No content returned from Groq API');
  }

  const parsed = JSON.parse(content) as GenerateQuizFromTopicOutput;

  if (!parsed.quiz || !Array.isArray(parsed.quiz)) {
    throw new Error('Invalid quiz format returned from AI');
  }

  return parsed;
}
