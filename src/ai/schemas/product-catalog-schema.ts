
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

export type Product = z.infer<typeof ProductSchema>;

export const GenerateProductCatalogOutputSchema = z.object({
  products: z.array(ProductSchema).describe('The generated list of products.'),
});
export type GenerateProductCatalogOutput = z.infer<typeof GenerateProductCatalogOutputSchema>;
