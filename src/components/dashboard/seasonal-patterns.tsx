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
import { Slider } from "@/components/ui/slider";
import { CalendarDays, Tag, X } from "lucide-react";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Checkbox } from "../ui/checkbox";

const initialPatterns = [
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
];

const allCategories = [
    "Grocery",
    "Health & Beauty",
    "Household",
    "Pharmacy",
    "General Merchandise",
    "Produce",
    "Dairy",
    "Meat & Seafood",
    "Pantry"
];


export function SeasonalPatterns() {
  const [patterns, setPatterns] = useState(initialPatterns);
  const [weeklySpecials, setWeeklySpecials] = useState({ duration: 7, categoriesPerWeek: 3, discountRange: [15, 30] });
  const [flashSales, setFlashSales] = useState({ enabled: false, avgPerMonth: 4, socialMediaBoost: 2.5 });

  const handlePatternImpactChange = (index: number, value: number) => {
    const newPatterns = [...patterns];
    newPatterns[index].impact = value;
    setPatterns(newPatterns);
  };
  
  const handleCategoryChange = (index: number, category: string, isChecked: boolean) => {
    const newPatterns = [...patterns];
    const currentCategories = newPatterns[index].categories;
    if (isChecked) {
      if (!currentCategories.includes(category)) {
        newPatterns[index].categories = [...currentCategories, category];
      }
    } else {
      newPatterns[index].categories = currentCategories.filter(c => c !== category);
    }
    setPatterns(newPatterns);
  };
  
  const removeCategory = (patternIndex: number, category: string) => {
    const newPatterns = [...patterns];
    newPatterns[patternIndex].categories = newPatterns[patternIndex].categories.filter(c => c !== category);
    setPatterns(newPatterns);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5" />
          Seasonal & Event Patterns
        </CardTitle>
        <CardDescription>
          Model seasonal variations and promotional events.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="space-y-4">
            <Label>Seasonal Variations</Label>
            {patterns.map((pattern, index) => (
              <div key={pattern.name} className="p-4 border rounded-lg space-y-4 bg-background">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-semibold">{pattern.name}</h4>
                        <p className="text-sm text-muted-foreground">{pattern.period}</p>
                    </div>
                    {pattern.active && <Badge variant="secondary">Active</Badge>}
                </div>
                <div className="space-y-2">
                    <Label className="text-sm font-normal">Impact Multiplier: {pattern.impact}x</Label>
                    <Slider 
                      value={[pattern.impact]} 
                      onValueChange={([val]) => handlePatternImpactChange(index, val)}
                      max={5} 
                      step={0.1} 
                    />
                </div>
                <div>
                    <Label className="text-sm font-normal mb-2 block">Affected Categories</Label>
                    <div className="flex flex-wrap gap-2 items-center">
                        {pattern.categories.map(cat => (
                            <Badge key={cat} variant="outline" className="flex items-center gap-1.5">
                                {cat}
                                <button onClick={() => removeCategory(index, cat)} className="hover:text-destructive">
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
                         <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs">+</Button>
                            </PopoverTrigger>
                            <PopoverContent className="p-2">
                               <div className="grid gap-2">
                                {allCategories.map(cat => (
                                    <Label key={cat} className="flex items-center gap-2 font-normal p-2 hover:bg-muted/50 rounded-md">
                                        <Checkbox 
                                            checked={pattern.categories.includes(cat)}
                                            onCheckedChange={(checked) => handleCategoryChange(index, cat, !!checked)}
                                        />
                                        {cat}
                                    </Label>
                                ))}
                               </div>
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
              </div>
            ))}
        </div>

        <div className="space-y-4 border-t pt-6">
            <Label className="flex items-center gap-2">
                <Tag className="h-4 w-4" />
                Promotional Patterns
            </Label>
            <div className="p-4 border rounded-lg space-y-4 bg-background">
                <h4 className="font-semibold">Weekly Specials</h4>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="weekly-duration" className="text-sm font-normal">Duration (days)</Label>
                        <Input 
                          id="weekly-duration" 
                          type="number" 
                          value={weeklySpecials.duration}
                          onChange={(e) => setWeeklySpecials({...weeklySpecials, duration: Number(e.target.value)})}
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="weekly-cats" className="text-sm font-normal">Categories per week</Label>
                        <Input 
                          id="weekly-cats" 
                          type="number" 
                          value={weeklySpecials.categoriesPerWeek}
                          onChange={(e) => setWeeklySpecials({...weeklySpecials, categoriesPerWeek: Number(e.target.value)})}
                        />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label className="text-sm font-normal">Discount Range ({weeklySpecials.discountRange[0]}% - {weeklySpecials.discountRange[1]}%)</Label>
                    <Slider 
                      value={weeklySpecials.discountRange} 
                      onValueChange={(val) => setWeeklySpecials({...weeklySpecials, discountRange: val})}
                      max={100} 
                      step={1} 
                    />
                </div>
            </div>
             <div className="p-4 border rounded-lg space-y-4 bg-background">
                <h4 className="font-semibold">Flash Sales</h4>
                <div className="flex items-center justify-between">
                    <Label htmlFor="flash-sale-toggle" className="text-sm font-normal">Enable Flash Sales</Label>
                    <Switch 
                      id="flash-sale-toggle" 
                      checked={flashSales.enabled}
                      onCheckedChange={(checked) => setFlashSales({...flashSales, enabled: checked})}
                    />
                </div>
                {flashSales.enabled && (
                    <>
                        <div className="space-y-2">
                            <Label htmlFor="flash-avg" className="text-sm font-normal">Avg. per month</Label>
                            <Input
                                id="flash-avg"
                                type="number"
                                value={flashSales.avgPerMonth}
                                onChange={(e) => setFlashSales({ ...flashSales, avgPerMonth: Number(e.target.value) })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-normal">Social Media Boost: {flashSales.socialMediaBoost}x</Label>
                            <Slider
                                value={[flashSales.socialMediaBoost]}
                                onValueChange={([val]) => setFlashSales({ ...flashSales, socialMediaBoost: val })}
                                max={5}
                                step={0.1}
                            />
                        </div>
                    </>
                )}
            </div>
        </div>

      </CardContent>
    </Card>
  );
}
