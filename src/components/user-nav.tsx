
'use client';

import { Button } from '@/components/ui/button';
import { useQuizCreation } from './quiz-creation-provider';

export function UserNav() {
  const { setOpen: openQuizCreation } = useQuizCreation();

  return (
    <Button onClick={() => openQuizCreation(true)}>
      New Quiz
    </Button>
  );
}
