// src/ai/flows/generate-documentation.ts
'use server';
/**
 * @fileOverview A GenAI-powered tool to automatically generate documentation for a given codebase.
 *
 * - generateDocumentation - A function that generates documentation for a given codebase.
 * - GenerateDocumentationInput - The input type for the generateDocumentation function.
 * - GenerateDocumentationOutput - The return type for the generateDocumentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDocumentationInputSchema = z.object({
  codebase: z
    .string()
    .describe('The codebase for which to generate documentation.'),
});
export type GenerateDocumentationInput = z.infer<
  typeof GenerateDocumentationInputSchema
>;

const GenerateDocumentationOutputSchema = z.object({
  documentation: z.string().describe('The generated documentation.'),
});
export type GenerateDocumentationOutput = z.infer<
  typeof GenerateDocumentationOutputSchema
>;

export async function generateDocumentation(
  input: GenerateDocumentationInput
): Promise<GenerateDocumentationOutput> {
  return generateDocumentationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDocumentationPrompt',
  input: {schema: GenerateDocumentationInputSchema},
  output: {schema: GenerateDocumentationOutputSchema},
  prompt: `You are a documentation generator. Analyze the following codebase and generate comprehensive documentation.  The documentation should be clear, concise, and easy to understand.  Include information about the architecture, technologies used, and deployment process.

Codebase:
{{codebase}}`,
});

const generateDocumentationFlow = ai.defineFlow(
  {
    name: 'generateDocumentationFlow',
    inputSchema: GenerateDocumentationInputSchema,
    outputSchema: GenerateDocumentationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
