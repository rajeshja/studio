"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CloudSun } from "lucide-react";
import { WeatherEventSuggester } from "./weather-event-suggester";


export function ExternalFactors() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CloudSun className="h-5 w-5" />
          External Factor Configuration
        </CardTitle>
        <CardDescription>
          Incorporate weather and economic events into your simulation.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <WeatherEventSuggester />
      </CardContent>
    </Card>
  );
}
