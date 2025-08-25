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
import { Users, RefreshCw } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";

const initialSegments = [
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
];

export function CustomerBehavior() {
  const [customerBase, setCustomerBase] = useState(50000);
  const [segments, setSegments] = useState(initialSegments);

  const rebalancePercentages = () => {
    const total = segments.reduce((sum, item) => sum + item.percentage, 0);
    if (total === 0 || total === 100) return;

    let rebalanced = segments.map(item => ({ ...item, percentage: Math.round((item.percentage / total) * 100) }));
    
    const rebalancedTotal = rebalanced.reduce((sum, item) => sum + item.percentage, 0);
    if (rebalancedTotal !== 100) {
      const diff = 100 - rebalancedTotal;
      rebalanced[0].percentage += diff;
    }
    setSegments(rebalanced);
  };

  const handleSegmentChange = (index: number, field: string, value: any) => {
    const newSegments = [...segments];
    (newSegments[index] as any)[field] = value;
    setSegments(newSegments);
  };

  const handleBasketChange = (index: number, newBasket: [number, number]) => {
    const newSegments = [...segments];
    newSegments[index].basket.min = newBasket[0];
    newSegments[index].basket.max = newBasket[1];
    setSegments(newSegments);
  }

  const totalSegmentPercentage = segments.reduce((sum, s) => sum + s.percentage, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Customer Behavior
        </CardTitle>
        <CardDescription>
          Configure customer segments and their shopping patterns.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-3">
            <Label htmlFor="customer-base">Customer Base Size</Label>
            <Input 
              id="customer-base" 
              type="number" 
              value={customerBase}
              onChange={(e) => setCustomerBase(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="grid gap-3">
          <div className="flex justify-between items-center">
            <Label>Customer Segments ({totalSegmentPercentage}%)</Label>
            {totalSegmentPercentage !== 100 && (
              <Button variant="outline" size="sm" onClick={rebalancePercentages}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Rebalance
              </Button>
            )}
          </div>
          <Accordion type="multiple" className="w-full">
            {segments.map((seg, index) => (
              <AccordionItem value={seg.name} key={seg.name}>
                <AccordionTrigger>
                  <div className="flex justify-between items-center w-full pr-4">
                    <span>{seg.name}</span>
                    <span className="text-muted-foreground">{seg.percentage}%</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-normal">Percentage</Label>
                    <Slider 
                      value={[seg.percentage]} 
                      onValueChange={([val]) => handleSegmentChange(index, 'percentage', val)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-normal">Basket Size (avg: {Math.round((seg.basket.min + seg.basket.max)/2)})</Label>
                    <Slider 
                      value={[seg.basket.min, seg.basket.max]} 
                      onValueChange={([min, max]) => handleBasketChange(index, [min, max])}
                      max={100} 
                      step={1} 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-normal">Visit Frequency</Label>
                      <Select 
                        value={seg.visitFrequency}
                        onValueChange={(val) => handleSegmentChange(index, 'visitFrequency', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-normal">Price Sensitivity</Label>
                      <Select 
                        value={seg.sensitivity}
                        onValueChange={(val) => handleSegmentChange(index, 'sensitivity', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="very_low">Very Low</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="very_high">Very High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </CardContent>
    </Card>
  );
}
