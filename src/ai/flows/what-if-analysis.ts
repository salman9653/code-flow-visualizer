'use server';
/**
 * @fileOverview AI "What If?" analysis flow.
 * Analyzes a hypothetical change to a code snippet and explains the resulting runtime behavior changes.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WhatIfInputSchema = z.object({
  originalCode: z.string().describe('The current code snippet in the editor.'),
  language: z.string().describe('The programming language of the snippet.'),
  query: z.string().describe('The user\'s "What if" question (e.g., "What if line 3 was a Promise?").'),
});
export type WhatIfInput = z.infer<typeof WhatIfInputSchema>;

const WhatIfOutputSchema = z.object({
  hypotheticalCode: z.string().describe('The code snippet as it would look with the requested change applied.'),
  changeSummary: z.string().describe('A brief summary of the change interpreted from the user query.'),
  behavioralDifference: z.string().describe('An explanation of how the runtime behavior changes compared to the original.'),
  hypotheticalTrace: z.array(z.object({
    step: z.string().describe('Description of the step.'),
    impact: z.string().describe('The impact on the runtime (e.g., "Queued in Microtasks").'),
  })).describe('A simplified trace of the hypothetical execution.'),
});
export type WhatIfOutput = z.infer<typeof WhatIfOutputSchema>;

export async function whatIfAnalysis(input: WhatIfInput): Promise<WhatIfOutput> {
  return whatIfAnalysisFlow(input);
}

const whatIfPrompt = ai.definePrompt({
  name: 'whatIfAnalysisPrompt',
  input: { schema: WhatIfInputSchema },
  output: { schema: WhatIfOutputSchema },
  prompt: `You are an expert programming runtime simulator. The user wants to explore a "What If" scenario for their code.

Original Code ({{language}}):
\`\`\`
{{{originalCode}}}
\`\`\`

User Query: "{{{query}}}"

Your task:
1. Interpret the user's change and provide the resulting "Hypothetical Code".
2. Explain exactly how this change alters the execution flow (e.g., shifting from synchronous to asynchronous, changing stack priority, etc.).
3. Provide a simplified step-by-step trace of how the execution would proceed in this new version.

Be technically precise but educational. Focus on the language's specific runtime model (e.g., Event Loop for JS, Goroutine scheduler for Go).`,
});

const whatIfAnalysisFlow = ai.defineFlow(
  {
    name: 'whatIfAnalysisFlow',
    inputSchema: WhatIfInputSchema,
    outputSchema: WhatIfOutputSchema,
  },
  async (input) => {
    const { output } = await whatIfPrompt(input);
    return output!;
  }
);
