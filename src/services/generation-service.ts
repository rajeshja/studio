
'use server';

import { generateProductCatalog } from "@/ai/flows/generate-product-catalog-flow";
import { Product } from "@/ai/schemas/product-catalog-schema";

// This is a simplified programmatic data generation service.
// In a real-world scenario, this would be much more complex,
// involving detailed logic for each aspect of the configuration.

let productCatalogCache: Product[] | null = null;

export async function getProductCatalog(config: any, forceRefresh: boolean = false): Promise<Product[]> {
  if (productCatalogCache && !forceRefresh) {
    return productCatalogCache;
  }
  
  console.log("Generating new product catalog from AI...");
  const result = await generateProductCatalog(config.productCatalog);
  productCatalogCache = result.products;
  console.log(`Generated and cached ${productCatalogCache!.length} products.`);
  return productCatalogCache;
}

// Helper to sleep for a short duration to allow UI updates
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateTransactions(config: any) {
  const products = await getProduct_catalog(config);
  const { timeRange } = config.timeSettings;
  const { storeFormats } = config.storeNetwork;
  const { segments } = config.customerBehavior;

  if (!timeRange?.from || !timeRange?.to) {
    return [];
  }

  const transactions = [];
  const totalStores = storeFormats.reduce((sum: number, f: any) => sum + f.count, 0);
  const storeIds = Array.from({ length: totalStores }, (_, i) => `STORE-${i + 1}`);

  const startDate = new Date(timeRange.from);
  const endDate = new Date(timeRange.to);
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Let's aim for about 1 transaction per store per day on average to avoid timeouts
  // This is a more reasonable number for a web-based generation tool.
  const totalTransactions = totalStores * diffDays * 1;
  
  console.log(`Generating ${totalTransactions} transactions over ${diffDays} days for ${totalStores} stores.`);

  for (let i = 0; i < totalTransactions; i++) {
    const transactionId = `TXN-${Date.now()}-${i}`;
    const storeId = storeIds[Math.floor(Math.random() * storeIds.length)];
    
    const randomTimestamp = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    
    const customerSegment = segments[Math.floor(Math.random() * segments.length)];
    const basketSize = Math.floor(Math.random() * (customerSegment.basket.max - customerSegment.basket.min + 1)) + customerSegment.basket.min;

    const items = [];
    let totalAmount = 0;

    for (let j = 0; j < basketSize; j++) {
        if (products.length === 0) continue;
        const product = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        const price = product.price;
        items.push({
            sku: product.sku,
            quantity: quantity,
            price: price,
        });
        totalAmount += quantity * price;
    }

    if (items.length > 0) {
      transactions.push({
        transactionId,
        storeId,
        timestamp: randomTimestamp.toISOString(),
        totalAmount: parseFloat(totalAmount.toFixed(2)),
        items,
      });
    }
  }
  
  return transactions;
}
