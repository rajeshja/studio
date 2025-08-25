"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { CalendarDays, Tag } from "lucide-react";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";

export function SeasonalPatterns() {
  const patterns = [
    {
      name: "Back to School",
      period: "08-15 to 09-15",
      categories: ["Household", "Health & Beauty"],
      impact: 1.8,
    },
    {
      name: "Winter Holidays",
      period: "11-20 to 12-31",
      categories: ["Grocery", "Beverages", "Merchandise"],
      impact: 2.5,
    },
    {
      name: "Summer Peak",
      period: "06-01 to 08-31",
      categories: ["Beverages", "Produce", "Frozen"],
      impact: 1.4,
    },
  ];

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
            {patterns.map((pattern) => (
              <div key={pattern.name} className="p-4 border rounded-lg space-y-4 bg-background">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-semibold">{pattern.name}</h4>
                        <p className="text-sm text-muted-foreground">{pattern.period}</p>
                    </div>
                    <Badge variant="secondary">Active</Badge>
                </div>
                <div className="space-y-2">
                    <Label className="text-sm font-normal">Impact Multiplier: {pattern.impact}x</Label>
                    <Slider defaultValue={[pattern.impact]} max={5} step={0.1} />
                </div>
                <div>
                    <Label className="text-sm font-normal mb-2 block">Affected Categories</Label>
                    <div className="flex flex-wrap gap-2">
                        {pattern.categories.map(cat => <Badge key={cat} variant="outline">{cat}</Badge>)}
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
                        <Input id="weekly-duration" type="number" defaultValue={7} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="weekly-cats" className="text-sm font-normal">Categories per week</Label>
                        <Input id="weekly-cats" type="number" defaultValue={3} />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label className="text-sm font-normal">Discount Range (15% - 30%)</Label>
                    <Slider defaultValue={[15, 30]} max={100} step={1} />
                </div>
            </div>
             <div className="p-4 border rounded-lg space-y-4 bg-background">
                <h4 className="font-semibold">Flash Sales</h4>
                <div className="flex items-center justify-between">
                    <Label htmlFor="flash-sale-toggle" className="text-sm font-normal">Enable Flash Sales</Label>
                    <Switch id="flash-sale-toggle" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="flash-avg" className="text-sm font-normal">Avg. per month</Label>
                    <Input id="flash-avg" type="number" defaultValue={4} />
                </div>
                 <div className="space-y-2">
                    <Label className="text-sm font-normal">Social Media Boost: 2.5x</Label>
                    <Slider defaultValue={[2.5]} max={5} step={0.1} />
                </div>
            </div>
        </div>

      </CardContent>
    </Card>
  );
}
