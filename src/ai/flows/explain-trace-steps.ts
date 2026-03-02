'use server';
/**
 * @fileOverview Provides a batch of natural language explanations for an entire execution trace.
 *
 * - explainTraceSteps - A function that requests an AI explanation for all steps in a trace.
 * - ExplainTraceStepsInput - The input type for the function.
 * - ExplainTraceStepsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TraceStepSchema = z.object({
  stepIndex: z.number(),
  lineNumber: z.number(),
  lineContent: z.string(),
  callStack: z.array(z.string()),
  webApis: z.array(z.string()),
  taskQueue: z.array(z.string()),
  microtaskQueue: z.array(z.string()),
  eventLoopStatus: z.string(),
  console: z.array(z.string()),
});

const ExplainTraceStepsInputSchema = z.object({
  codeSnippet: z.string().describe('The full code snippet (includes language marker).'),
  trace: z.array(TraceStepSchema).describe('The full array of trace steps from the simulator.'),
});
export type ExplainTraceStepsInput = z.infer<typeof ExplainTraceStepsInputSchema>;

const ExplainTraceStepsOutputSchema = z.object({
  explanations: z.array(z.string()).describe('An array of strings where each entry matches the index of the input trace.'),
});
export type ExplainTraceStepsOutput = z.infer<typeof ExplainTraceStepsOutputSchema>;

export async function explainTraceSteps(input: ExplainTraceStepsInput): Promise<ExplainTraceStepsOutput> {
  return explainTraceStepsFlow(input);
}

const traceStepsPrompt = ai.definePrompt({
  name: 'explainTraceStepsPrompt',
  input: { schema: ExplainTraceStepsInputSchema },
  output: { schema: ExplainTraceStepsOutputSchema },
  prompt: `You are an expert in programming runtimes. You are provided with a code snippet (language noted at top) and a full execution trace representing the step-by-step movement of the runtime state.

Your task is to generate a concise, clear explanation for EVERY step in the trace.

Code Snippet:
\`\`\`
{{{codeSnippet}}}
\`\`\`

Trace Data (JSON):
{{#each trace}}
Step {{stepIndex}}:
- Line: {{lineNumber}} ({{{lineContent}}})
- Call Stack: [{{#each callStack}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
- Web APIs/Env: [{{#each webApis}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
- Task/Macrotask Queue: [{{#each taskQueue}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
- Microtask Queue: [{{#each microtaskQueue}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
- Event Loop: {{eventLoopStatus}}
- Console: [{{#each console}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
---
{{/each}}

Return an array of strings, one for each step. Each string should explain what happened in that specific step and why, according to the rules of the language's execution model. Keep explanations educational but brief (2-3 sentences max per step).`,
});

const explainTraceStepsFlow = ai.defineFlow(
  {
    name: 'explainTraceStepsFlow',
    inputSchema: ExplainTraceStepsInputSchema,
    outputSchema: ExplainTraceStepsOutputSchema,
  },
  async (input) => {
    const { output } = await traceStepsPrompt(input);
    return output!;
  }
);
