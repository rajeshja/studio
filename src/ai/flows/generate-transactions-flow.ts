'use server';

/**
 * @fileOverview Generates a set of simulated transaction data based on a detailed configuration.
 *
 * - generateTransactions - A function that generates transaction data.
 * - GenerateTransactionsInput - The input type for the generateTransactions function.
 * - GenerateTransactionsOutput - The return type for the generateTransactions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TransactionItemSchema = z.object({
  sku: z.string().describe('The stock keeping unit for the item.'),
  quantity: z.number().describe('The number of units sold.'),
  price: z.number().describe('The price per unit.'),
});

const TransactionSchema = z.object({
  transactionId: z.string().describe('A unique identifier for the transaction.'),
  storeId: z.string().describe('The identifier for the store where the transaction occurred.'),
  timestamp: z.string().describe('The ISO 8601 timestamp of the transaction.'),
  totalAmount: z.number().describe('The total amount of the transaction.'),
  items: z.array(TransactionItemSchema).describe('The items included in the transaction.'),
});


export const GenerateTransactionsInputSchema = z.any().describe('The full simulation configuration object.');
export const GenerateTransactionsOutputSchema = z.object({
    generatedTransactions: z.array(TransactionSchema).describe('An array of generated transaction objects based on the input configuration. The number of transactions should be representative of the time range provided, e.g., a multi-year range should produce hundreds or thousands of transactions.'),
});

export type GenerateTransactionsInput = z.infer<typeof GenerateTransactionsInputSchema>;
export type GenerateTransactionsOutput = z.infer<typeof GenerateTransactionsOutputSchema>;


export async function generateTransactions(input: GenerateTransactionsInput): Promise<GenerateTransactionsOutput> {
  return generateTransactionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTransactionsPrompt',
  input: {schema: GenerateTransactionsInputSchema},
  output: {schema: GenerateTransactionsOutputSchema},
  prompt: `You are a sophisticated retail data simulation engine. Based on the provided configuration JSON, generate a realistic and comprehensive set of transaction data.

  Configuration:
  \`\`\`json
  {{{json input}}}
  \`\`\`

  Key Instructions:
  - The number of transactions should be realistic for the given time range. A multi-year range should result in hundreds or thousands of transactions.
  - Timestamps must be within the specified 'timeRange' and in ISO 8601 format.
  - Distribute transactions across different stores based on 'storeNetwork' formats and distribution.
  - Reflect 'customerBehavior' segments in transaction size, frequency, and value.
  - Incorporate 'seasonalPatterns' and 'externalFactors' by creating spikes or dips in sales for the relevant categories and time periods.
  - The variety of products sold should align with the 'productCatalog' categories and brand distribution.
  - Ensure 'totalAmount' is the sum of (quantity * price) for all items in a transaction.
  - Generate realistic but random-looking IDs for transactions, stores, and SKUs.
  
  Generate the transaction data now.`,
});

const generateTransactionsFlow = ai.defineFlow(
  {
    name: 'generateTransactionsFlow',
    inputSchema: GenerateTransactionsInputSchema,
    outputSchema: GenerateTransactionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
