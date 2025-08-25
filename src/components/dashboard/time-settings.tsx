"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Clock } from "lucide-react";

export function TimeSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Time Range Configuration
        </CardTitle>
        <CardDescription>
          Define the time period and granularity of the generated data.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid gap-3">
          <Label htmlFor="date-range">Time Range</Label>
          <DateRangePicker />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="grid gap-3">
            <Label htmlFor="data-frequency">Data Frequency</Label>
            <Select defaultValue="daily">
              <SelectTrigger id="data-frequency">
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-3">
            <Label htmlFor="timezone">Timezone</Label>
            <Select defaultValue="america/new_york">
              <SelectTrigger id="timezone">
                <SelectValue placeholder="Select timezone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="america/new_york">America/New_York</SelectItem>
                <SelectItem value="america/los_angeles">America/Los_Angeles</SelectItem>
                <SelectItem value="europe/london">Europe/London</SelectItem>
                <SelectItem value="asia/tokyo">Asia/Tokyo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="backfill" className="flex flex-col gap-1">
            <span>Backfill Missing Days</span>
            <span className="font-normal text-sm text-muted-foreground">
              Ensure data continuity by generating entries for all days.
            </span>
          </Label>
          <Switch id="backfill" defaultChecked />
        </div>
      </CardContent>
    </Card>
  );
}
