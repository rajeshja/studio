"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { Package, RefreshCw } from "lucide-react";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';


const initialCategories = [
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
];

const initialBrands = [
  { name: "National Brands", percentage: 60, color: "#29ABE2" },
  { name: "Private Label", percentage: 25, color: "#3F51B5" },
  { name: "Regional", percentage: 10, color: "#E0F7FA" },
  { name: "Premium", percentage: 5, color: "#8dd1e1" },
]

export function ProductCatalog() {
  const [totalProducts, setTotalProducts] = useState(25000);
  const [categories, setCategories] = useState(initialCategories);
  const [brands, setBrands] = useState(initialBrands);

  const rebalancePercentages = (items: any[], setter: Function, parentIndex?: number) => {
    const total = items.reduce((sum, item) => sum + item.percentage, 0);
    if (total === 0 || total === 100) return;

    let rebalanced = items.map(item => ({ ...item, percentage: Math.round((item.percentage / total) * 100) }));
    
    const rebalancedTotal = rebalanced.reduce((sum, item) => sum + item.percentage, 0);
    if (rebalancedTotal !== 100) {
      const diff = 100 - rebalancedTotal;
      rebalanced[0].percentage += diff;
    }

    if (parentIndex !== undefined) {
      const newCategories = [...categories];
      newCategories[parentIndex].subcategories = rebalanced;
      setCategories(newCategories);
    } else {
      setter(rebalanced);
    }
  };

  const handleCategoryPercentageChange = (index: number, value: number) => {
    const newCategories = [...categories];
    newCategories[index].percentage = value;
    setCategories(newCategories);
  };
  
  const handleSubcategoryPercentageChange = (catIndex: number, subIndex: number, value: number) => {
    const newCategories = [...categories];
    newCategories[catIndex].subcategories[subIndex].percentage = value;
    setCategories(newCategories);
  };

  const handleAttributeChange = (catIndex: number, subIndex: number, attrIndex: number, checked: boolean) => {
    const newCategories = [...categories];
    newCategories[catIndex].subcategories[subIndex].attributes[attrIndex].checked = checked;
    setCategories(newCategories);
  };

  const handleBrandPercentageChange = (index: number, value: number) => {
    const newBrands = [...brands];
    newBrands[index].percentage = value;
    setBrands(newBrands);
  }

  const totalCategoryPercentage = categories.reduce((sum, c) => sum + c.percentage, 0);
  const totalBrandPercentage = brands.reduce((sum, b) => sum + b.percentage, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Product Catalog Configuration
        </CardTitle>
        <CardDescription>
          Build the product hierarchy and define assortment characteristics.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-3">
            <Label htmlFor="total-products">Total Products (SKUs)</Label>
            <Input 
              id="total-products" 
              type="number" 
              value={totalProducts} 
              onChange={(e) => setTotalProducts(Number(e.target.value))} 
            />
          </div>
        </div>

        <div className="grid gap-3">
          <div className="flex justify-between items-center">
            <Label>Category Distribution ({totalCategoryPercentage}%)</Label>
            {totalCategoryPercentage !== 100 && (
              <Button variant="outline" size="sm" onClick={() => rebalancePercentages(categories, setCategories)}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Rebalance
              </Button>
            )}
          </div>
          <Accordion type="single" collapsible className="w-full">
            {categories.map((cat, catIndex) => {
              const totalSubCategoryPercentage = cat.subcategories.reduce((sum, s) => sum + s.percentage, 0);
              return (
              <AccordionItem value={cat.name} key={cat.name}>
                <AccordionTrigger>
                  <div className="flex justify-between items-center w-full pr-4">
                    <span>{cat.name}</span>
                    <span className="text-muted-foreground">{cat.percentage}%</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-4 pr-1 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-normal">Category Percentage</Label>
                    <Slider 
                      value={[cat.percentage]} 
                      onValueChange={([val]) => handleCategoryPercentageChange(catIndex, val)}
                    />
                  </div>
                  {cat.subcategories && cat.subcategories.length > 0 && (
                     <div className="space-y-4 pt-2 border-t">
                      <div className="flex justify-between items-center">
                        <h4 className="font-semibold text-sm">Subcategories ({totalSubCategoryPercentage}%)</h4>
                        {totalSubCategoryPercentage !== 100 && (
                          <Button variant="outline" size="sm" onClick={() => rebalancePercentages(cat.subcategories, setCategories, catIndex)}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Rebalance
                          </Button>
                        )}
                      </div>
                      {cat.subcategories.map((sub, subIndex) => (
                        <div key={sub.name} className="space-y-3">
                           <div className="flex justify-between items-center w-full">
                            <span className="text-sm">{sub.name}</span>
                            <span className="text-sm text-muted-foreground">{sub.percentage}%</span>
                          </div>
                          <Slider 
                            value={[sub.percentage]} 
                            onValueChange={([val]) => handleSubcategoryPercentageChange(catIndex, subIndex, val)}
                          />
                          {sub.attributes && sub.attributes.map((attr, attrIndex) => (
                             <div key={attr.label} className="flex items-center justify-between">
                               <Label htmlFor={`${sub.name}-${attr.label}`} className="text-sm font-normal">{attr.label}</Label>
                               <Switch 
                                id={`${sub.name}-${attr.label}`} 
                                checked={attr.checked} 
                                onCheckedChange={(checked) => handleAttributeChange(catIndex, subIndex, attrIndex, checked)}
                               />
                             </div>
                          ))}
                        </div>
                      ))}
                     </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            )})}
          </Accordion>
        </div>

        <div className="grid gap-3">
          <div className="flex justify-between items-center">
            <Label>Brand Distribution ({totalBrandPercentage}%)</Label>
            {totalBrandPercentage !== 100 && (
              <Button variant="outline" size="sm" onClick={() => rebalancePercentages(brands, setBrands)}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Rebalance
              </Button>
            )}
          </div>
          <div className="p-4 bg-muted/50 rounded-lg flex items-center gap-6">
            <div className="w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={brands} dataKey="percentage" nameKey="name" cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2}>
                      {brands.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Legend iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="flex-1 grid gap-3">
              {brands.map((brand, index) => (
                 <div key={brand.name}>
                  <Label className="text-sm font-normal">{brand.name} ({brand.percentage}%)</Label>
                  <Slider 
                    value={[brand.percentage]}
                    onValueChange={([val]) => handleBrandPercentageChange(index, val)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
