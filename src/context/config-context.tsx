
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { DateRange } from 'react-day-picker';

// Initial State definitions

const initialTimeSettings = {
  timeRange: {
    from: new Date(2020, 0, 1),
    to: new Date(2024, 11, 31),
  } as DateRange | undefined,
  dataFrequency: "daily",
  timezone: "america/new_york",
  backfill: true,
};

const initialStoreNetwork = {
  distribution: { urban: 40, suburban: 40, rural: 20 },
  storeFormats: [
    { name: "Supermarket", count: 80, sizeMin: 20000, sizeMax: 60000 },
    { name: "Convenience", count: 40, sizeMin: 1000, sizeMax: 3000 },
    { name: "Warehouse", count: 20, sizeMin: 80000, sizeMax: 150000 },
    { name: "Express", count: 10, sizeMin: 5000, sizeMax: 15000 },
  ],
};

const initialProductCatalog = {
    totalProducts: 25000,
    categories: [
        { 
          name: "Grocery", 
          percentage: 60,
          subcategories: [
            { name: "Produce", percentage: 15, attributes: [{ label: "Seasonal", checked: true }] },
            { name: "Dairy", percentage: 12, attributes: [{ label: "Perishable", checked: true }] },
            { name: "Meat & Seafood", percentage: 10, attributes: [{ label: "Perishable", checked: true }] },
            { name: "Pantry", percentage: 35, attributes: [{ label: "Shelf Stable", checked: true }] },
          ]
        },
        { name: "Health & Beauty", percentage: 15, subcategories: [] },
        { name: "Household", percentage: 12, subcategories: [] },
        { name: "Pharmacy", percentage: 8, subcategories: [] },
        { name: "General Merchandise", percentage: 5, subcategories: [] },
    ],
    brands: [
      { name: "National Brands", percentage: 60, color: "#29ABE2" },
      { name: "Private Label", percentage: 25, color: "#3F51B5" },
      { name: "Regional", percentage: 10, color: "#E0F7FA" },
      { name: "Premium", percentage: 5, color: "#8dd1e1" },
    ]
};

const initialCustomerBehavior = {
    customerBase: 50000,
    segments: [
      {
        name: "Families",
        percentage: 35,
        basket: { min: 15, max: 45, avg: 28 },
        visitFrequency: "weekly",
        sensitivity: "medium",
      },
      {
        name: "Singles",
        percentage: 25,
        basket: { min: 3, max: 15, avg: 8 },
        visitFrequency: "weekly",
        sensitivity: "high",
      },
      {
        name: "Seniors",
        percentage: 20,
        basket: { min: 8, max: 25, avg: 16 },
        visitFrequency: "monthly",
        sensitivity: "high",
      },
      {
        name: "Students",
        percentage: 10,
        basket: { min: 2, max: 12, avg: 6 },
        visitFrequency: "weekly",
        sensitivity: "very_high",
      },
      {
        name: "Affluent",
        percentage: 10,
        basket: { min: 20, max: 80, avg: 45 },
        visitFrequency: "monthly",
        sensitivity: "low",
      },
    ],
};

const initialSeasonalPatterns = {
    patterns: [
      {
        name: "Back to School",
        period: "08-15 to 09-15",
        categories: ["Household", "Health & Beauty"],
        impact: 1.8,
        active: true,
      },
      {
        name: "Winter Holidays",
        period: "11-20 to 12-31",
        categories: ["Grocery", "General Merchandise"],
        impact: 2.5,
        active: true,
      },
      {
        name: "Summer Peak",
        period: "06-01 to 08-31",
        categories: ["Grocery", "General Merchandise"],
        impact: 1.4,
        active: true,
      },
    ],
    weeklySpecials: { duration: 7, categoriesPerWeek: 3, discountRange: [15, 30] },
    flashSales: { enabled: false, avgPerMonth: 4, socialMediaBoost: 2.5 },
};

const initialExternalFactors = {
  weatherEvents: [] as string[],
};


const initialState = {
  timeSettings: initialTimeSettings,
  storeNetwork: initialStoreNetwork,
  productCatalog: initialProductCatalog,
  customerBehavior: initialCustomerBehavior,
  seasonalPatterns: initialSeasonalPatterns,
  externalFactors: initialExternalFactors,
};

type ConfigState = typeof initialState;

interface ConfigContextType {
  config: ConfigState;
  setConfig: React.Dispatch<React.SetStateAction<ConfigState>>;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfig] = useState<ConfigState>(initialState);

  return (
    <ConfigContext.Provider value={{ config, setConfig }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};
