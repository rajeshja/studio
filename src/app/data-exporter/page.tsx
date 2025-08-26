
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Download, FileJson, FileText, Loader } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useConfig } from "@/context/config-context";
import { generateTransactions } from "@/ai/flows/generate-transactions-flow";

export default function DataExporterPage() {
  const [format, setFormat] = useState("json");
  const [loading, setLoading] = useState(false);
  const { config } = useConfig();

  const handleDownload = async () => {
    setLoading(true);
    toast({
      title: "Generating Data...",
      description: "Your dataset is being generated. This may take a few moments.",
    });

    try {
        const transactionData = await generateTransactions(config);

        toast({
            title: "Download Started",
            description: `Your data is being prepared as a ${format.toUpperCase()} file.`,
        });

        const dataToExport = {
          simulationConfiguration: config,
          generatedTransactions: transactionData.generatedTransactions,
        };


        let fileContent = "";
        let mimeType = "";
        let fileExtension = "";

        if (format === "csv") {
            const header = "transactionId,storeId,timestamp,totalAmount,sku,quantity,price";
            const rows = dataToExport.generatedTransactions.flatMap(t =>
                t.items.map(i =>
                    `${t.transactionId},${t.storeId},${t.timestamp},${t.totalAmount},${i.sku},${i.quantity},${i.price}`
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

    } catch (error) {
        console.error("Failed to generate or download data:", error);
        toast({
            variant: "destructive",
            title: "Generation Failed",
            description: "Could not generate the dataset. Please try again.",
        });
    } finally {
        setLoading(false);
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
          <Button size="lg" onClick={handleDownload} disabled={loading}>
            {loading ? <Loader className="mr-2 h-5 w-5 animate-spin" /> : <Download className="mr-2 h-5 w-5" />}
            Download Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
