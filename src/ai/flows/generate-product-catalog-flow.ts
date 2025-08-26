'use server';

/**
 * @fileOverview Generates a detailed product catalog based on high-level categories.
 *
 * - generateProductCatalog - A function that generates a product catalog.
 * - GenerateProductCatalogInput - The input type for the generateProductCatalog function.
 * - GenerateProductCatalogOutput - The return type for the generateProductCatalog function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProductCategoryInputSchema = z.object({
  name: z.string().describe('The name of the product category.'),
  percentage: z.number().describe('The percentage of the total products that this category represents.'),
  subcategories: z.array(z.object({
    name: z.string(),
    percentage: z.number(),
    attributes: z.array(z.object({
      label: z.string(),
      checked: z.boolean(),
    })),
  })).describe('A list of subcategories within this category.'),
});

export const GenerateProductCatalogInputSchema = z.object({
  totalProducts: z.number().describe('The total number of products to generate across all categories.'),
  categories: z.array(ProductCategoryInputSchema).describe('The list of product categories to generate products for.'),
});

export type GenerateProductCatalogInput = z.infer<typeof GenerateProductCatalogInputSchema>;


const ProductSchema = z.object({
  sku: z.string().describe('A unique stock keeping unit for the product.'),
  name: z.string().describe('The name of the product.'),
  category: z.string().describe('The main category the product belongs to.'),
  subcategory: z.string().describe('The subcategory the product belongs to.'),
  price: z.number().describe('The retail price of the product.'),
});

export const GenerateProductCatalogOutputSchema = z.object({
  products: z.array(ProductSchema).describe('The generated list of products.'),
});
export type GenerateProductCatalogOutput = z.infer<typeof GenerateProductCatalogOutputSchema>;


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
