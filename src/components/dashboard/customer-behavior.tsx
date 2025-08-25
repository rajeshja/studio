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
import { Users } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CustomerBehavior() {
  const segments = [
    {
      name: "Families",
      percentage: 35,
      basket: { min: 15, max: 45, avg: 28 },
      sensitivity: "medium",
    },
    {
      name: "Singles",
      percentage: 25,
      basket: { min: 3, max: 15, avg: 8 },
      sensitivity: "high",
    },
    {
      name: "Seniors",
      percentage: 20,
      basket: { min: 8, max: 25, avg: 16 },
      sensitivity: "high",
    },
    {
      name: "Students",
      percentage: 10,
      basket: { min: 2, max: 12, avg: 6 },
      sensitivity: "very_high",
    },
    {
      name: "Affluent",
      percentage: 10,
      basket: { min: 20, max: 80, avg: 45 },
      sensitivity: "low",
    },
  ];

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
            <Input id="customer-base" type="number" defaultValue="50000" />
          </div>
        </div>

        <div className="grid gap-3">
          <Label>Customer Segments</Label>
          <Accordion type="multiple" className="w-full">
            {segments.map((seg) => (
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
                    <Slider defaultValue={[seg.percentage]} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-normal">Basket Size (avg: {seg.basket.avg})</Label>
                    <Slider defaultValue={[seg.basket.min, seg.basket.max]} max={100} step={1} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-normal">Visit Frequency</Label>
                      <Select defaultValue="weekly">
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
                      <Select defaultValue={seg.sensitivity}>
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
