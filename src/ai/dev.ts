
import { config } from 'dotenv';
config({ path: ['.env.local', '.env'] });

import '@/ai/flows/generate-quiz-from-topic.ts';
