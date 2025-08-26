
"use client";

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
import { useConfig } from "@/context/config-context";


export function ProductCatalog() {
  const { config, setConfig } = useConfig();
  const { totalProducts, categories, brands } = config.productCatalog;
  
  const rebalancePercentages = (items: any[], setter: (items: any[]) => void) => {
    const total = items.reduce((sum, item) => sum + item.percentage, 0);
    if (total === 0 || total === 100) return;

    let rebalanced = items.map(item => ({ ...item, percentage: Math.round((item.percentage / total) * 100) }));
    
    const rebalancedTotal = rebalanced.reduce((sum, item) => sum + item.percentage, 0);
    if (rebalancedTotal !== 100) {
      const diff = 100 - rebalancedTotal;
      rebalanced[0].percentage += diff;
    }

    setter(rebalanced);
  };
  
  const handleTotalProductsChange = (value: number) => {
    setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, totalProducts: value } }));
  }

  const handleCategoryPercentageChange = (index: number, value: number) => {
    const newCategories = [...categories];
    newCategories[index].percentage = value;
    setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, categories: newCategories } }));
  };
  
  const handleSubcategoryPercentageChange = (catIndex: number, subIndex: number, value: number) => {
    const newCategories = [...categories];
    newCategories[catIndex].subcategories[subIndex].percentage = value;
    setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, categories: newCategories } }));
  };

  const handleAttributeChange = (catIndex: number, subIndex: number, attrIndex: number, checked: boolean) => {
    const newCategories = [...categories];
    newCategories[catIndex].subcategories[subIndex].attributes[attrIndex].checked = checked;
    setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, categories: newCategories } }));
  };

  const handleBrandPercentageChange = (index: number, value: number) => {
    const newBrands = [...brands];
    newBrands[index].percentage = value;
    setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, brands: newBrands } }));
  }
  
  const setCatalogCategories = (newCategories: any[]) => {
    setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, categories: newCategories } }));
  }

  const setCatalogBrands = (newBrands: any[]) => {
    setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, brands: newBrands } }));
  }
  
  const setSubcategories = (catIndex: number) => (newSubcategories: any[]) => {
     const newCategories = [...categories];
     newCategories[catIndex].subcategories = newSubcategories;
     setConfig(prev => ({ ...prev, productCatalog: { ...prev.productCatalog, categories: newCategories } }));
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
              onChange={(e) => handleTotalProductsChange(Number(e.target.value))} 
            />
          </div>
        </div>

        <div className="grid gap-3">
          <div className="flex justify-between items-center">
            <Label>Category Distribution ({totalCategoryPercentage}%)</Label>
            {totalCategoryPercentage !== 100 && (
              <Button variant="outline" size="sm" onClick={() => rebalancePercentages(categories, setCatalogCategories)}>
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
                          <Button variant="outline" size="sm" onClick={() => rebalancePercentages(cat.subcategories, setSubcategories(catIndex))}>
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
              <Button variant="outline" size="sm" onClick={() => rebalancePercentages(brands, setCatalogBrands)}>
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
