import type { GenerateQuizFromTopicOutput } from '@/ai/flows/generate-quiz-from-topic';

// A single question in a quiz, derived from the GenAI flow output
export type Question = GenerateQuizFromTopicOutput['quiz'][0];

// The entire quiz, which is an array of questions
export type Quiz = GenerateQuizFromTopicOutput['quiz'];

// The structure for tracking a user's answer to a question during a quiz session
export type UserAnswer = {
  questionIndex: number;
  answer: string;
  isCorrect: boolean;
};

// Data structure for a user's quiz history, to be stored and displayed on the profile page
export type QuizHistory = {
  id: string;
  topic: string;
  score: number;
  totalQuestions: number;
  date: string; // ISO 8601 date string
  difficulty: 'easy' | 'medium' | 'hard';
  timeTaken: number; // Time in seconds
};
