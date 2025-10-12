
'use server';

import { generateCompellingHeadline } from '@/ai/flows/generate-compelling-headline';

export async function fetchHeadline() {
  try {
    const result = await generateCompellingHeadline({
      companyDescription:
        'FnHyper AI is a leading provider of AI-driven cloud services for enterprise businesses. We offer cutting-edge solutions for data analytics, machine learning, and process automation to help large organizations optimize their operations and drive growth.',
      keyFeatures:
        'Scalable AI infrastructure, Advanced data analytics, Custom machine learning models, Automated workflows, Enterprise-grade security and compliance.',
    });
    return { headline: result.headline };
  } catch (error) {
    console.error('Error generating headline:', error);
    return { error: 'Failed to generate a new headline. Please try again later.' };
  }
}
