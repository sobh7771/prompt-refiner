'use server';

import { generateRefinedPrompt } from './lib/ollama';

export async function refinePrompt(rawPrompt: string): Promise<string> {
  if (!rawPrompt.trim()) {
    throw new Error('Prompt cannot be empty');
  }

  try {
    const refinedText = await generateRefinedPrompt(rawPrompt);
    return refinedText;
  } catch (error) {
    console.error('Error refining prompt:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to refine prompt. Is Ollama running?',
    );
  }
}
