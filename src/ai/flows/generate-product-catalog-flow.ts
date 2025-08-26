
'use server';

/**
 * @fileOverview Generates a detailed product catalog based on high-level categories.
 *
 * - generateProductCatalog - A function that generates a product catalog.
 */

import { ai } from '@/ai/genkit';
import { GenerateProductCatalogInput, GenerateProductCatalogInputSchema, GenerateProductCatalogOutput, GenerateProductCatalogOutputSchema } from '@/ai/schemas/product-catalog-schema';


export async function generateProductCatalog(input: GenerateProductCatalogInput): Promise<GenerateProductCatalogOutput> {
  return generateProductCatalogFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductCatalogPrompt',
  input: { schema: GenerateProductCatalogInputSchema },
  output: { schema: GenerateProductCatalogOutputSchema },
  prompt: `You are a product catalog specialist for a large retail chain. Your task is to generate a realistic product catalog based on the provided category structure and total product count.

  Configuration:
  \`\`\`json
  {{{json input}}}
  \`\`\`

  Key Instructions:
  - Generate a total of {{totalProducts}} products, distributed among the categories and subcategories according to their specified percentages.
  - For each product, create a realistic, common product name.
  - Assign a realistic retail price for each product, appropriate for its category.
  - Generate a unique, random-looking SKU for each product (e.g., "SKU-84720").
  - Ensure the 'category' and 'subcategory' fields for each product are correctly assigned.
  - The final output must be a JSON object matching the requested output schema.

  Generate the product catalog now.`,
});


const generateProductCatalogFlow = ai.defineFlow(
  {
    name: 'generateProductCatalogFlow',
    inputSchema: GenerateProductCatalogInputSchema,
    outputSchema: GenerateProductCatalogOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
