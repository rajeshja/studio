"use client";

import { TimeSettings } from "@/components/dashboard/time-settings";
import { StoreNetwork } from "@/components/dashboard/store-network";
import { ProductCatalog } from "@/components/dashboard/product-catalog";
import { CustomerBehavior } from "@/components/dashboard/customer-behavior";
import { SeasonalPatterns } from "@/components/dashboard/seasonal-patterns";
import { ExternalFactors } from "@/components/dashboard/external-factors";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function Home() {
  const handleGenerate = () => {
    console.log("Generating dataset...");
    // In a real application, you would trigger the data generation process here.
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Configuration Dashboard</h1>
        <p className="text-muted-foreground">
          Configure parameters to generate realistic retail datasets for your ML models.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-8">
          <TimeSettings />
          <ProductCatalog />
          <SeasonalPatterns />
        </div>
        <div className="flex flex-col gap-8">
          <StoreNetwork />
          <CustomerBehavior />
          <ExternalFactors />
        </div>
      </div>
      <div className="flex justify-end mt-4">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <PlayCircle className="mr-2 h-5 w-5" />
              Generate Dataset
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Data Generation</AlertDialogTitle>
              <AlertDialogDescription>
                This will start the dataset generation process with the current configuration. 
                This may take several minutes. Are you sure you want to continue?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleGenerate}>
                Generate
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
