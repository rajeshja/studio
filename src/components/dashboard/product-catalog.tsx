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
import { Package } from "lucide-react";
import { Switch } from "../ui/switch";

export function ProductCatalog() {
  const categories = [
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
    { name: "Health & Beauty", percentage: 15 },
    { name: "Household", percentage: 12 },
    { name: "Pharmacy", percentage: 8 },
    { name: "General Merchandise", percentage: 5 },
  ];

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
            <Input id="total-products" type="number" defaultValue="25000" />
          </div>
        </div>

        <div className="grid gap-3">
          <Label>Category Distribution</Label>
          <Accordion type="single" collapsible className="w-full">
            {categories.map((cat) => (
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
                    <Slider defaultValue={[cat.percentage]} />
                  </div>
                  {cat.subcategories && (
                     <div className="space-y-4 pt-2 border-t">
                      <h4 className="font-semibold text-sm">Subcategories</h4>
                      {cat.subcategories.map(sub => (
                        <div key={sub.name} className="space-y-3">
                           <div className="flex justify-between items-center w-full">
                            <span className="text-sm">{sub.name}</span>
                            <span className="text-sm text-muted-foreground">{sub.percentage}%</span>
                          </div>
                          <Slider defaultValue={[sub.percentage]} />
                          {sub.attributes && sub.attributes.map(attr => (
                             <div key={attr.label} className="flex items-center justify-between">
                               <Label htmlFor={`${sub.name}-${attr.label}`} className="text-sm font-normal">{attr.label}</Label>
                               <Switch id={`${sub.name}-${attr.label}`} defaultChecked={attr.checked} />
                             </div>
                          ))}
                        </div>
                      ))}
                     </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="grid gap-3">
          <Label>Brand Distribution</Label>
          <div className="p-4 bg-muted/50 rounded-lg flex items-center gap-6">
            <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center text-xs text-muted-foreground">Pie Chart</div>
            <div className="flex-1 grid gap-3">
              <div>
                <Label className="text-sm font-normal">National Brands (60%)</Label>
                <Slider defaultValue={[60]} />
              </div>
              <div>
                <Label className="text-sm font-normal">Private Label (25%)</Label>
                <Slider defaultValue={[25]} />
              </div>
              <div>
                <Label className="text-sm font-normal">Regional (10%)</Label>
                <Slider defaultValue={[10]} />
              </div>
              <div>
                <Label className="text-sm font-normal">Premium (5%)</Label>
                <Slider defaultValue={[5]} />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
