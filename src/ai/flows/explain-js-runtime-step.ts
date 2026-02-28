'use server';
/**
 * @fileOverview Provides a natural language explanation of the JavaScript runtime state at a given step.
 *
 * - explainJsRuntimeStep - A function that requests an AI explanation of the JS runtime.
 * - ExplainJsRuntimeStepInput - The input type for the explainJsRuntimeStep function.
 * - ExplainJsRuntimeStepOutput - The return type for the explainJsRuntimeStep function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainJsRuntimeStepInputSchema = z.object({
  codeSnippet: z.string().describe('The full JavaScript code snippet being visualized.'),
  currentLineNumber: z.number().describe('The 1-based line number currently being executed.'),
  currentLineContent: z.string().describe('The content of the line currently being executed.'),
  callStackState: z.string().describe('A textual representation of the current call stack, showing function calls. Example: "main() -> foo()"'),
  webApiState: z.string().describe('A textual representation of active Web APIs (e.g., setTimeout, fetch). Example: "setTimeout(callback, 1000) active"'),
  taskQueueState: z.string().describe('A textual representation of the current task queue. Example: "[callback_from_setTimeout]"'),
  microtaskQueueState: z.string().describe('A textual representation of the current microtask queue. Example: "[promise_resolve_handler]"'),
  eventLoopDescription: z.string().describe('A description of what the event loop is currently doing or checking. Example: "Event loop is checking microtask queue"'),
  consoleOutput: z.string().describe('The current console output generated so far.'),
  previousExplanation: z.string().optional().describe('The explanation provided for the previous step, to maintain context.'),
});
export type ExplainJsRuntimeStepInput = z.infer<typeof ExplainJsRuntimeStepInputSchema>;

const ExplainJsRuntimeStepOutputSchema = z.object({
  explanation: z.string().describe('A natural language explanation of what is happening in the JavaScript runtime at this step and why.'),
});
export type ExplainJsRuntimeStepOutput = z.infer<typeof ExplainJsRuntimeStepOutputSchema>;

export async function explainJsRuntimeStep(input: ExplainJsRuntimeStepInput): Promise<ExplainJsRuntimeStepOutput> {
  return explainJsRuntimeStepFlow(input);
}

const runtimeStepPrompt = ai.definePrompt({
  name: 'explainJsRuntimeStepPrompt',
  input: { schema: ExplainJsRuntimeStepInputSchema },
  output: { schema: ExplainJsRuntimeStepOutputSchema },
  prompt: `You are an expert in JavaScript runtime, specializing in explaining the event loop, call stack, Web APIs, task queue, and microtask queue. Your task is to provide a concise, natural language explanation of what is currently happening in the JavaScript runtime given the provided state. Focus on the current execution step, state changes, and the 'why' behind them. Avoid overly technical jargon where possible, or explain it simply.

Here is the full JavaScript code:
\`\`\`javascript
{{{codeSnippet}}}
\`\`\`

---
Current Execution Step:
Line {{currentLineNumber}}: 
\`\`\`
{{{currentLineContent}}}
\`\`\`

---
Current State of the JavaScript Runtime:

Call Stack:
{{{callStackState}}}

Web APIs:
{{{webApiState}}}

Task Queue:
{{{taskQueueState}}}

Microtask Queue:
{{{microtaskQueueState}}}

Event Loop:
{{{eventLoopDescription}}}

Current Console Output:
\`\`\`
{{{consoleOutput}}}
\`\`\`

{{#if previousExplanation}}
Previous Step's Explanation (for context):
{{{previousExplanation}}}
{{/if}}

---
Explain in simple terms what is happening at this step in the JavaScript runtime, focusing on the current line, any changes to the call stack, queues, or Web APIs, and why these changes are occurring based on JavaScript's execution model and the event loop. Structure your explanation clearly.`,
});

const explainJsRuntimeStepFlow = ai.defineFlow(
  {
    name: 'explainJsRuntimeStepFlow',
    inputSchema: ExplainJsRuntimeStepInputSchema,
    outputSchema: ExplainJsRuntimeStepOutputSchema,
  },
  async (input) => {
    const { output } = await runtimeStepPrompt(input);
    return output!;
  }
);
