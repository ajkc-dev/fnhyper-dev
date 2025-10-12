'use server';

/**
 * @fileOverview A flow that generates a compelling headline for FnHyper AI's landing page.
 *
 * - generateCompellingHeadline - A function that generates a headline.
 * - GenerateCompellingHeadlineInput - The input type for the generateCompellingHeadline function.
 * - GenerateCompellingHeadlineOutput - The return type for the generateCompellingHeadline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCompellingHeadlineInputSchema = z.object({
  companyDescription: z
    .string()
    .describe(
      'A description of FnHyper AI, its services, and its target audience (enterprise businesses).'
    ),
  keyFeatures: z
    .string()
    .describe(
      'A list of key features and benefits that FnHyper AI offers to enterprise businesses.'
    ),
});
export type GenerateCompellingHeadlineInput = z.infer<
  typeof GenerateCompellingHeadlineInputSchema
>;

const GenerateCompellingHeadlineOutputSchema = z.object({
  headline: z
    .string()
    .describe(
      'A compelling headline that clearly articulates the value proposition of FnHyper AI for enterprise businesses.'
    ),
});
export type GenerateCompellingHeadlineOutput = z.infer<
  typeof GenerateCompellingHeadlineOutputSchema
>;

export async function generateCompellingHeadline(
  input: GenerateCompellingHeadlineInput
): Promise<GenerateCompellingHeadlineOutput> {
  return generateCompellingHeadlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCompellingHeadlinePrompt',
  input: {schema: GenerateCompellingHeadlineInputSchema},
  output: {schema: GenerateCompellingHeadlineOutputSchema},
  prompt: `You are a marketing expert specializing in creating compelling headlines for technology companies.

  Based on the following information about FnHyper AI, generate a headline that effectively communicates its value proposition to enterprise businesses.

  Company Description: {{{companyDescription}}}
  Key Features and Benefits: {{{keyFeatures}}}

  Headline:`, // Removed the reference to the example headlines
});

const generateCompellingHeadlineFlow = ai.defineFlow(
  {
    name: 'generateCompellingHeadlineFlow',
    inputSchema: GenerateCompellingHeadlineInputSchema,
    outputSchema: GenerateCompellingHeadlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
