
"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { suggestWeatherEvents, SuggestWeatherEventsInput } from "@/ai/flows/suggest-weather-events";
import { Loader, Wand2, Wind, PlusCircle, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { useConfig } from "@/context/config-context";

export function WeatherEventSuggester() {
  const { config, setConfig } = useConfig();
  const { weatherEvents } = config.externalFactors;
  const [input, setInput] = useState<SuggestWeatherEventsInput>({
    location: "New York, NY",
    month: "July",
    year: "2024",
  });
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const handleSuggest = async () => {
    setLoading(true);
    setError(null);
    setSuggestions([]);
    try {
      const result = await suggestWeatherEvents(input);
      setSuggestions(result.events);
    } catch (e) {
      setError("Failed to get suggestions. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const addEvent = (event: string) => {
    if (!weatherEvents.includes(event)) {
      setConfig(prev => ({ ...prev, externalFactors: { ...prev.externalFactors, weatherEvents: [...weatherEvents, event] } }));
    }
    setSuggestions(suggestions.filter(s => s !== event));
  };
  
  const removeEvent = (event: string) => {
     setConfig(prev => ({ ...prev, externalFactors: { ...prev.externalFactors, weatherEvents: weatherEvents.filter(e => e !== event) } }));
  };


  return (
    <div className="p-4 border rounded-lg space-y-4 bg-background">
      <div className="flex justify-between items-start">
        <div>
            <h4 className="font-semibold flex items-center gap-2">
                <Wand2 className="h-4 w-4 text-accent" />
                Weather Event Suggester (AI)
            </h4>
            <p className="text-sm text-muted-foreground">
                Get AI-powered suggestions for location-based weather events.
            </p>
        </div>
      </div>

       {weatherEvents.length > 0 && (
        <div className="space-y-2">
          <Label>Active Weather Events</Label>
          <div className="flex flex-wrap gap-2">
            {weatherEvents.map((event, index) => (
              <Badge key={index} variant="secondary" className="flex items-center gap-1.5">
                {event}
                <button onClick={() => removeEvent(event)} className="hover:text-destructive">
                    <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={input.location}
            onChange={(e) => setInput({ ...input, location: e.target.value })}
            placeholder="e.g., Miami, FL"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="month">Month</Label>
          <Select value={input.month} onValueChange={(value) => setInput({ ...input, month: value })}>
            <SelectTrigger id="month">
              <SelectValue placeholder="Select month" />
            </SelectTrigger>
            <SelectContent>
              {months.map(month => (
                <SelectItem key={month} value={month}>{month}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Year</Label>
          <Input
            id="year"
            value={input.year}
            onChange={(e) => setInput({ ...input, year: e.target.value })}
            placeholder="e.g., 2024"
          />
        </div>
      </div>
      <Button onClick={handleSuggest} disabled={loading}>
        {loading ? (
          <Loader className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        Suggest Events
      </Button>

      {error && <p className="text-sm text-destructive">{error}</p>}
      
      {suggestions.length > 0 && (
        <div className="space-y-2 pt-4">
          <h5 className="font-semibold">Suggested Events:</h5>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {suggestions.map((event, index) => (
              <li key={index} className="flex items-center justify-between gap-2 p-2 hover:bg-muted/50 rounded-md">
                <div className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-primary" />
                  {event}
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => addEvent(event)}>
                  <PlusCircle className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
