'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting related projects based on the description of a given project.
 *
 * - suggestRelatedProjects - A function that takes a project description and returns a list of suggested related projects.
 * - SuggestRelatedProjectsInput - The input type for the suggestRelatedProjects function.
 * - SuggestRelatedProjectsOutput - The output type for the suggestRelatedProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedProjectsInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('The description of the project for which to suggest related projects.'),
});

export type SuggestRelatedProjectsInput = z.infer<typeof SuggestRelatedProjectsInputSchema>;

const SuggestRelatedProjectsOutputSchema = z.object({
  relatedProjects: z
    .array(z.string())
    .describe('A list of suggested related projects based on the project description.'),
});

export type SuggestRelatedProjectsOutput = z.infer<typeof SuggestRelatedProjectsOutputSchema>;

export async function suggestRelatedProjects(
  input: SuggestRelatedProjectsInput
): Promise<SuggestRelatedProjectsOutput> {
  return suggestRelatedProjectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedProjectsPrompt',
  input: {schema: SuggestRelatedProjectsInputSchema},
  output: {schema: SuggestRelatedProjectsOutputSchema},
  prompt: `Given the following project description, suggest related projects that would enhance understanding of the project.
\nProject Description: {{{projectDescription}}}
\nSuggest related projects in a list format:
`, // Removed triple curly braces
});

const suggestRelatedProjectsFlow = ai.defineFlow(
  {
    name: 'suggestRelatedProjectsFlow',
    inputSchema: SuggestRelatedProjectsInputSchema,
    outputSchema: SuggestRelatedProjectsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
