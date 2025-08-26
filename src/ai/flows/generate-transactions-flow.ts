'use server';

/**
 * @fileOverview Generates a set of simulated transaction data based on a detailed configuration.
 *
 * - generateTransactions - A function that generates transaction data.
 * - GenerateTransactionsInput - The input type for the generateTransactions function.
 * - GenerateTransactionsOutput - The return type for the generateTransactions function.
 */

import {ai} from '@/ai/genkit';
import { GenerateTransactionsInputSchema, GenerateTransactionsOutputSchema, GenerateTransactionsInput, GenerateTransactionsOutput } from '@/ai/schemas/transaction-schema';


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
