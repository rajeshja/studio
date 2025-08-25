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
import { Slider } from "@/components/ui/slider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Store } from "lucide-react";
import Image from "next/image";

const initialStoreFormats = [
  { name: "Supermarket", count: 80, sizeMin: 20000, sizeMax: 60000 },
  { name: "Convenience", count: 40, sizeMin: 1000, sizeMax: 3000 },
  { name: "Warehouse", count: 20, sizeMin: 80000, sizeMax: 150000 },
  { name: "Express", count: 10, sizeMin: 5000, sizeMax: 15000 },
];

const initialGeoClusters = [
  { name: "Northeast", stores: 30, climate: "Temperate" },
  { name: "Southeast", stores: 35, climate: "Subtropical" },
  { name: "Midwest", stores: 25, climate: "Continental" },
  { name: "West", stores: 35, climate: "Varied" },
  { name: "Southwest", stores: 25, climate: "Arid" },
];

export function StoreNetwork() {
  const [totalStores, setTotalStores] = useState(150);
  const [distribution, setDistribution] = useState({ urban: 40, suburban: 40, rural: 20 });
  const [storeFormats, setStoreFormats] = useState(initialStoreFormats);
  
  const handleFormatCountChange = (index: number, count: number) => {
    const newFormats = [...storeFormats];
    newFormats[index].count = count;
    setStoreFormats(newFormats);
  };

  const totalFormatCount = storeFormats.reduce((sum, f) => sum + f.count, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Store className="h-5 w-5" />
          Store Network Configuration
        </CardTitle>
        <CardDescription>
          Define the characteristics of your retail store network.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-3">
            <Label htmlFor="store-count">Total Stores</Label>
            <Input 
              id="store-count" 
              type="number" 
              value={totalStores}
              onChange={(e) => setTotalStores(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="grid gap-3">
          <Label>Store Distribution</Label>
          <div className="p-4 bg-muted/50 rounded-lg flex items-center gap-6">
            <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center text-xs text-muted-foreground">Pie Chart</div>
            <div className="flex-1 grid gap-3">
              <div>
                <Label className="text-sm font-normal">Urban ({distribution.urban}%)</Label>
                <Slider 
                  value={[distribution.urban]} 
                  onValueChange={([val]) => setDistribution({...distribution, urban: val})}
                />
              </div>
              <div>
                <Label className="text-sm font-normal">Suburban ({distribution.suburban}%)</Label>
                <Slider 
                  value={[distribution.suburban]}
                  onValueChange={([val]) => setDistribution({...distribution, suburban: val})}
                />
              </div>
              <div>
                <Label className="text-sm font-normal">Rural ({distribution.rural}%)</Label>
                <Slider 
                  value={[distribution.rural]}
                  onValueChange={([val]) => setDistribution({...distribution, rural: val})}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          <Label>Store Formats ({totalFormatCount})</Label>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Format</TableHead>
                <TableHead>Count</TableHead>
                <TableHead>Size Range (sqft)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {storeFormats.map((format, index) => (
                <TableRow key={format.name}>
                  <TableCell className="font-medium">{format.name}</TableCell>
                  <TableCell>
                    <Input 
                      type="number" 
                      value={format.count} 
                      onChange={(e) => handleFormatCountChange(index, Number(e.target.value))}
                      className="h-8 w-20" 
                    />
                  </TableCell>
                  <TableCell>{`${format.sizeMin.toLocaleString("en-US")} - ${format.sizeMax.toLocaleString("en-US")}`}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="grid gap-3">
          <Label>Geographic Clusters</Label>
          <div className="relative">
            <Image 
              src="https://placehold.co/800x400" 
              width={800} 
              height={400} 
              alt="Geographic map of store clusters" 
              className="rounded-lg object-cover"
              data-ai-hint="world map"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg flex items-end p-4">
              <p className="text-white text-sm">Map interface for geographic distribution (drag-and-drop cluster assignment).</p>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
