"use client";

import { useState, useEffect } from "react";
import { TimeSettings } from "@/components/dashboard/time-settings";
import { StoreNetwork } from "@/components/dashboard/store-network";
import { ProductCatalog } from "@/components/dashboard/product-catalog";
import { CustomerBehavior } from "@/components/dashboard/customer-behavior";
import { SeasonalPatterns } from "@/components/dashboard/seasonal-patterns";
import { ExternalFactors } from "@/components/dashboard/external-factors";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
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
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isGenerating && progress < 100) {
      timer = setTimeout(() => {
        setProgress(progress + 1);
      }, 50); // Adjust timing to control speed of progress bar
    }
    if (progress === 100) {
      setIsGenerating(false);
    }
    return () => clearTimeout(timer);
  }, [isGenerating, progress]);


  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    console.log("Generating dataset...");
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

      {isGenerating && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-sm">
           <div className="max-w-4xl mx-auto">
             <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-medium">Generating dataset...</p>
                <p className="text-sm font-semibold">{progress}%</p>
             </div>
             <Progress value={progress} className="w-full" />
           </div>
        </div>
      )}
    </div>
  );
}
