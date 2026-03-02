'use server';
/**
 * @fileOverview Provides a deep dive explanation of an entire code snippet's execution flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainFullCodeInputSchema = z.object({
  codeSnippet: z.string().describe('The full code snippet to analyze (includes language marker).'),
});
export type ExplainFullCodeInput = z.infer<typeof ExplainFullCodeInputSchema>;

const ExplainFullCodeOutputSchema = z.object({
  summary: z.string().describe('A high-level summary of what the code does.'),
  executionFlow: z.array(z.object({
    phase: z.string().describe('The execution phase (e.g., Initialization, Async operations, etc.).'),
    explanation: z.string().describe('What happens during this phase.'),
  })).describe('A breakdown of the execution order.'),
  keyTakeaways: z.array(z.string()).describe('Key concepts illustrated by this snippet.'),
});
export type ExplainFullCodeOutput = z.infer<typeof ExplainFullCodeOutputSchema>;

export async function explainFullCode(input: ExplainFullCodeInput): Promise<ExplainFullCodeOutput> {
  return explainFullCodeFlow(input);
}

const fullCodePrompt = ai.definePrompt({
  name: 'explainFullCodePrompt',
  input: { schema: ExplainFullCodeInputSchema },
  output: { schema: ExplainFullCodeOutputSchema },
  prompt: `You are an expert technical educator specializing in programming runtimes and concurrency models.
Analyze the provided code snippet and explain its execution flow in great detail. Note the language specified at the top.

Code Snippet:
\`\`\`
{{{codeSnippet}}}
\`\`\`

Focus on:
1. The order of operations (Synchronous vs Asynchronous).
2. How the runtime environment (Call Stack, Event Loop, Queues) handles this specific language's constructs.
3. Why certain behaviors occur (e.g., non-blocking I/O, coroutine yielding).

Structure your response with a clear summary, a phase-by-phase execution breakdown, and key educational takeaways.`,
});

const explainFullCodeFlow = ai.defineFlow(
  {
    name: 'explainFullCodeFlow',
    inputSchema: ExplainFullCodeInputSchema,
    outputSchema: ExplainFullCodeOutputSchema,
  },
  async (input) => {
    const { output } = await fullCodePrompt(input);
    return output!;
  }
);
