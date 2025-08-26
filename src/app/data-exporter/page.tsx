
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Download, FileJson, FileText } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function DataExporterPage() {
  const [format, setFormat] = useState("csv");

  const handleDownload = () => {
    console.log(`Downloading data as ${format}...`);
    toast({
      title: "Download Started",
      description: `Your data is being prepared as a ${format.toUpperCase()} file.`,
    });
    // In a real application, this would trigger an API call to get the data.
    // For this prototype, we'll just show a notification.
  };

  return (
    <div className="flex flex-col gap-8">
       <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Data Exporter</h1>
        <p className="text-muted-foreground">
          Download your generated dataset in the format you need.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Download Configuration</CardTitle>
          <CardDescription>
            Select the format for your data export.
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
          <Button size="lg" onClick={handleDownload}>
            <Download className="mr-2 h-5 w-5" />
            Download Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
