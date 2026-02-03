
import { genkitNext } from '@genkit-ai/next';
import { ai } from '@/ai/genkit';
import '@/ai/flows/ai-recommendation-tool';

export const { GET, POST } = genkitNext(ai);
