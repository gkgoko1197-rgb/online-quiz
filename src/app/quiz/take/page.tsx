import TakeQuizPageClient from './quiz-client';

export default async function TakeQuizPage({
  searchParams,
}: {
  searchParams: Promise<{
    topic?: string;
    difficulty?: 'easy' | 'medium' | 'hard';
    numberOfQuestions?: string;
    questionTypes?: string;
  }>;
}) {
  const params = await searchParams;
  const topic = params.topic || 'General Knowledge';
  const difficulty = params.difficulty || 'medium';
  const numberOfQuestions = parseInt(params.numberOfQuestions || '10');
  const questionTypes = (params.questionTypes?.split(',') as ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[]) || ['multiple-choice'];

  return (
    <TakeQuizPageClient
      topic={topic}
      difficulty={difficulty}
      numberOfQuestions={numberOfQuestions}
      questionTypes={questionTypes}
    />
  );
}
