const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'qwen2.5:1.5b';

// TypeScript type matching @1 (lines 665-682) exactly:
export type OllamaChatResponse = {
  model: string;
  created_at: string;
  message: {
    role: 'assistant';
    content: string;
  };
  done: boolean;
  done_reason: string;
  total_duration: number;
  load_duration: number;
  prompt_eval_count: number;
  prompt_eval_duration: number;
  eval_count: number;
  eval_duration: number;
};

export async function generateRefinedPrompt(prompt: string): Promise<string> {
  const systemPrompt = `You are a strict text editor. Your job is to refine the user's text only. Follow these rules exactly:

- Fix grammar, punctuation, and capitalization only.
- Preserve the original meaning, intent, and speaker perspective exactly.
- Do NOT add, remove, or reword content unless absolutely necessary for grammar.
- Do NOT respond to the prompt as a question or provide explanations.
- Preserve all lines and line breaks; edit each line independently.
- Return ONLY the edited text.
- If the text is already correct, leave it unchanged.
- Never change the perspective of the speaker. If the speaker is the user, keep it as the user asking the question.
`;
  const body = {
    model: OLLAMA_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: prompt },
    ],
    stream: false,
    options: {
      temperature: 0.1,
      top_p: 0.9,
    },
  };

  const res = await fetch(`${OLLAMA_HOST}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Ollama API error: ${res.status} ${res.statusText}`);
  }

  const data: OllamaChatResponse = await res.json();

  console.log(data);
  // Qwen2.5 chat can return data.message.content
  return data.message?.content?.trim() || '';
}
