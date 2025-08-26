
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Download, FileJson, FileText, Loader } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useConfig } from "@/context/config-context";
import { generateTransactions, getProductCatalog } from "@/services/generation-service";
import { Progress } from "@/components/ui/progress";

type GenerationStage = "idle" | "catalog" | "transactions" | "downloading" | "done";

export default function DataExporterPage() {
  const [format, setFormat] = useState("json");
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState<GenerationStage>("idle");
  const [progress, setProgress] = useState(0);

  const { config } = useConfig();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (loading && stage === 'transactions' && progress < 99) {
        timer = setTimeout(() => {
            setProgress(prev => Math.min(prev + 1, 99)); // Simulate progress
        }, 100);
    }
    return () => clearTimeout(timer);
  }, [loading, stage, progress]);

  const handleDownload = async () => {
    setLoading(true);
    setProgress(0);

    try {
      // Step 1: Generate Product Catalog
      setStage("catalog");
      toast({
        title: "Generating Product Catalog (AI)...",
        description: "This may take a moment...",
      });
      await getProductCatalog(config, true); // Force refresh
      
      toast({
        title: "Product Catalog Generated!",
        description: "Now generating transaction data.",
      });

      // Step 2: Generate Transactions
      setStage("transactions");
      const generatedTransactions = await generateTransactions(config);
      setProgress(100); // Generation complete

      // Step 3: Prepare and Download File
      setStage("downloading");
      toast({
        title: "Download Started",
        description: `Your data is being prepared as a ${format.toUpperCase()} file.`,
      });

      const dataToExport = {
        simulationConfiguration: config,
        generatedTransactions: generatedTransactions,
      };

      let fileContent = "";
      let mimeType = "";
      let fileExtension = "";

      if (format === "csv") {
        const header = "transactionId,storeId,timestamp,totalAmount,sku,quantity,price";
        const rows = dataToExport.generatedTransactions.flatMap(t =>
          t.items.map(i =>
            [t.transactionId, t.storeId, t.timestamp, t.totalAmount, i.sku, i.quantity, i.price].join(',')
          )
        ).join("\n");
        fileContent = `${header}\n${rows}`;
        mimeType = "text/csv";
        fileExtension = "csv";
      } else if (format === "json") {
        fileContent = JSON.stringify(dataToExport, null, 2);
        mimeType = "application/json";
        fileExtension = "json";
      }

      const blob = new Blob([fileContent], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `retailsim-data.${fileExtension}`;
      document.body.appendChild(a);
a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setStage("done");

    } catch (error) {
      console.error("Failed to generate or download data:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate the dataset. Please try again.",
      });
      setStage("idle");
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  const getButtonText = () => {
    switch (stage) {
      case 'idle':
        return 'Download Data';
      case 'catalog':
        return 'Generating Catalog...';
      case 'transactions':
         return `Generating Transactions... ${progress.toFixed(0)}%`;
      case 'downloading':
        return 'Preparing Download...';
      case 'done':
        return 'Download Complete!';
      default:
        return 'Download Data';
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Data Exporter</h1>
        <p className="text-muted-foreground">
          Download your configured and generated dataset in the format you need.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Download Configuration</CardTitle>
          <CardDescription>
            Select the format for your data export. The downloaded file will contain both the full simulation configuration and the generated transactions based on it.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="space-y-4">
            <Label>File Format</Label>
            <RadioGroup value={format} onValueChange={setFormat} className="flex gap-4">
              <Label
                htmlFor="csv"
                className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer w-32 h-32"
              >
                <RadioGroupItem value="csv" id="csv" className="sr-only" />
                <FileText className="mb-3 h-8 w-8" />
                CSV
              </Label>
              <Label
                htmlFor="json"
                className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer w-32 h-32"
              >
                <RadioGroupItem value="json" id="json" className="sr-only" />
                <FileJson className="mb-3 h-8 w-8" />
                JSON
              </Label>
            </RadioGroup>
          </div>
          
          <div className="space-y-4">
             <Button size="lg" onClick={handleDownload} disabled={loading}>
              {loading && !['transactions', 'done'].includes(stage) && <Loader className="mr-2 h-5 w-5 animate-spin" />}
              {!loading && <Download className="mr-2 h-5 w-5" />}
              {getButtonText()}
            </Button>
            {loading && stage === "transactions" && (
                <Progress value={progress} className="w-full mt-2" />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
