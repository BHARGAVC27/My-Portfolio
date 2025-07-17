'use server';

import { suggestRelatedProjects } from '@/ai/flows/suggest-related-projects';

export async function getRelatedProjects(projectDescription: string) {
  try {
    const suggestions = await suggestRelatedProjects({ projectDescription });
    return suggestions;
  } catch (error) {
    console.error('Error getting related projects:', error);
    return { relatedProjects: [] };
  }
}
