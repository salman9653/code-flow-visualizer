'use server';
/**
 * @fileOverview A Text-to-Speech flow to narrate runtime step explanations.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

const NarrateStepInputSchema = z.string().describe('The explanation text to narrate.');
export type NarrateStepInput = z.infer<typeof NarrateStepInputSchema>;

const NarrateStepOutputSchema = z.object({
  media: z.string().describe('The base64 encoded audio data URI (WAV format).'),
});
export type NarrateStepOutput = z.infer<typeof NarrateStepOutputSchema>;

export async function narrateStep(input: NarrateStepInput): Promise<NarrateStepOutput> {
  return narrateStepFlow(input);
}

const narrateStepFlow = ai.defineFlow(
  {
    name: 'narrateStepFlow',
    inputSchema: NarrateStepInputSchema,
    outputSchema: NarrateStepOutputSchema,
  },
  async (text) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            // Using Algenib which is a high-quality female/neutral professional voice
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: `You are a friendly and expert female programming teacher. Narrate the following runtime step explanation clearly and at a moderate pace, as if you are teaching a student: ${text}`,
    });

    if (!media) {
      throw new Error('No audio media returned from the TTS model.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
