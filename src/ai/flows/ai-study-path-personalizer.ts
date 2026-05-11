'use server';
/**
 * @fileOverview A personalized study path AI agent.
 *
 * - aiStudyPathPersonalizer - A function that generates a personalized curriculum preview.
 * - AiStudyPathPersonalizerInput - The input type for the aiStudyPathPersonalizer function.
 * - AiStudyPathPersonalizerOutput - The return type for the aiStudyPathPersonalizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiStudyPathPersonalizerInputSchema = z.object({
  background: z.string().describe('User\u0027s educational or professional background in electrical engineering.'),
  experienceYears: z.number().int().min(0).describe('Number of years of practical electrical experience.').default(0),
  certifications: z.array(z.string()).describe('Relevant electrical certifications or licenses.').default([]),
  knowledgeAreas: z.array(z.string()).describe('Specific areas of electrical knowledge the user has (e.g., NBR 5410, grounding techniques, circuit design).').default([]),
  learningGoals: z.string().describe('What the user hopes to achieve by studying electrical concepts (e.g., pass an exam, improve job skills, understand home wiring).'),
  currentChallenges: z.string().optional().describe('Any specific electrical challenges or topics the user is currently struggling with.'),
});
export type AiStudyPathPersonalizerInput = z.infer<typeof AiStudyPathPersonalizerInputSchema>;

const AiStudyPathPersonalizerOutputSchema = z.object({
  personalizedCurriculumPreview: z.object({
    introduction: z.string().describe('An encouraging introduction to the personalized study path.'),
    recommendedChapters: z.array(z.object({
      title: z.string().describe('Title of the recommended chapter.'),
      relevance: z.string().describe('Explanation of why this chapter is relevant to the user.'),
      estimatedTime: z.string().optional().describe('Optional: Estimated time to complete this chapter.'),
    })).describe('A list of recommended chapters with their relevance.'),
    nextSteps: z.string().describe('Suggestions for how to proceed with the study path.'),
  }).describe('The personalized curriculum preview based on user input.'),
});
export type AiStudyPathPersonalizerOutput = z.infer<typeof AiStudyPathPersonalizerOutputSchema>;

export async function aiStudyPathPersonalizer(input: AiStudyPathPersonalizerInput): Promise<AiStudyPathPersonalizerOutput> {
  return aiStudyPathPersonalizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiStudyPathPersonalizerPrompt',
  input: {schema: AiStudyPathPersonalizerInputSchema},
  output: {schema: AiStudyPathPersonalizerOutputSchema},
  prompt: `You are an expert electrical engineering tutor designed to create personalized study paths.
Your goal is to analyze a prospective student's electrical knowledge and experience to generate a tailored curriculum preview, showing them the most relevant chapters to start with.

Use the following information about the student:

Background: {{{background}}}
Years of Experience: {{{experienceYears}}}
Certifications: {{#if certifications}}{{#each certifications}}- {{{this}}}\n{{/each}}{{else}}None\n{{/if}}
Known Knowledge Areas: {{#if knowledgeAreas}}{{#each knowledgeAreas}}- {{{this}}}\n{{/each}}{{else}}None\n{{/if}}
Learning Goals: {{{learningGoals}}}
{{#if currentChallenges}}Current Challenges: {{{currentChallenges}}}\n{{/if}}

Based on this information, recommend a personalized curriculum preview. Focus on fundamental concepts and areas that align with their stated goals and address any challenges. The curriculum should be a preview, suggesting initial chapters and their relevance.
`,
});

const aiStudyPathPersonalizerFlow = ai.defineFlow(
  {
    name: 'aiStudyPathPersonalizerFlow',
    inputSchema: AiStudyPathPersonalizerInputSchema,
    outputSchema: AiStudyPathPersonalizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
