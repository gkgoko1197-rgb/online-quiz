
'use client';

import { Button } from '@/components/ui/button';
import { useQuizCreation } from './quiz-creation-provider';
import { useTranslation } from '@/hooks/use-translation';

export function UserNav() {
  const { setOpen: openQuizCreation } = useQuizCreation();
  const { t } = useTranslation();

  return (
    <Button onClick={() => openQuizCreation(true)}>
      {t('userNav.newQuiz')}
    </Button>
  );
}
