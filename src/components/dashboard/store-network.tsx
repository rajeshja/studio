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
import { Store, RefreshCw } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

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

const DISTRIBUTION_COLORS = ['#29ABE2', '#3F51B5', '#E0F7FA'];

export function StoreNetwork() {
  const [totalStores, setTotalStores] = useState(150);
  const [distribution, setDistribution] = useState({ urban: 40, suburban: 40, rural: 20 });
  const [storeFormats, setStoreFormats] = useState(initialStoreFormats);
  
  const handleFormatCountChange = (index: number, count: number) => {
    const newFormats = [...storeFormats];
    newFormats[index].count = count;
    setStoreFormats(newFormats);
  };

  const rebalanceDistribution = () => {
    const total = Object.values(distribution).reduce((sum, value) => sum + value, 0);
    if (total === 0 || total === 100) return;
    
    const rebalanced = Object.entries(distribution).reduce((acc, [key, value]) => {
      acc[key as keyof typeof distribution] = Math.round((value / total) * 100);
      return acc;
    }, {} as typeof distribution);

    // Adjust for rounding errors to ensure total is exactly 100
    const finalTotal = Object.values(rebalanced).reduce((sum, value) => sum + value, 0);
    if (finalTotal !== 100) {
      const keys = Object.keys(rebalanced) as (keyof typeof distribution)[];
      const diff = 100 - finalTotal;
      rebalanced[keys[0]] += diff;
    }

    setDistribution(rebalanced);
  };

  const totalFormatCount = storeFormats.reduce((sum, f) => sum + f.count, 0);
  const totalDistribution = Object.values(distribution).reduce((sum, v) => sum + v, 0);
  const distributionData = Object.entries(distribution).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));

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
            <div className="flex justify-between items-center">
              <Label>Store Distribution ({totalDistribution}%)</Label>
              {totalDistribution !== 100 && (
                <Button variant="outline" size="sm" onClick={rebalanceDistribution}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Rebalance
                </Button>
              )}
            </div>
          <div className="p-4 bg-muted/50 rounded-lg flex items-center gap-6">
            <div className="w-24 h-24">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={distributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={40} fill="#8884d8">
                    {distributionData.map((entry, index) => <Cell key={`cell-${index}`} fill={DISTRIBUTION_COLORS[index % DISTRIBUTION_COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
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
