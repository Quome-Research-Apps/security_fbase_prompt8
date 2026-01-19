 "use client";

import { useState } from "react";
import { useActions } from "@genkit-ai/next/useActions";
import { Loader2, Wand2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { getProperties, getPropertyById } from "@/lib/data";
import type { AnalyzePropertyPerformanceOutput } from "@/ai/flows/analyze-property-performance";
import { Separator } from "../ui/separator";

export function PerformanceAnalyzer() {
  const { analyzePropertyPerformance } = useActions("analyze-property-performance.ts");
  const properties = getProperties();
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalyzePropertyPerformanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!selectedPropertyId) {
      setError("Please select a property to analyze.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    const property = getPropertyById(selectedPropertyId);
    if (!property) {
      setError("Could not find the selected property.");
      setIsLoading(false);
      return;
    }

    try {
      const result = await analyzePropertyPerformance({
        propertyAddress: `${property.address.street}, ${property.address.city}, ${property.address.state}`,
        financialData: `Monthly Income: $${property.financials.monthlyIncome}, Monthly Expenses: $${property.financials.monthlyExpenses}. YTD Income: $${property.financials.ytdIncome}, YTD Expenses: $${property.financials.ytdExpenses}.`,
        marketTrends: "The local market is currently experiencing steady growth, with property values increasing by 3% over the last year. Rental demand is high, especially for single-family homes.",
      });
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError("An error occurred during analysis. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Run Analysis</CardTitle>
        <CardDescription>
          Select a property and let our AI provide a detailed performance report.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col sm:flex-row gap-4 items-center">
        <Select
            onValueChange={setSelectedPropertyId}
            value={selectedPropertyId ?? undefined}
        >
          <SelectTrigger className="w-full sm:w-[300px]">
            <SelectValue placeholder="Select a property..." />
          </SelectTrigger>
          <SelectContent>
            {properties.map((prop) => (
              <SelectItem key={prop.id} value={prop.id}>
                {prop.address.street}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          onClick={handleAnalyze}
          disabled={isLoading || !selectedPropertyId}
          className="w-full sm:w-auto"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Analyze Property
        </Button>
      </CardContent>
      {(isLoading || analysis || error) && (
        <CardFooter className="flex flex-col items-start gap-4 border-t pt-6">
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Analyzing... this may take a moment.</span>
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {analysis && (
            <div className="space-y-6 w-full text-sm">
                <div className="space-y-2">
                    <h3 className="font-semibold text-lg text-primary">Analysis Summary</h3>
                    <p className="text-muted-foreground">{analysis.summary}</p>
                </div>
                <Separator/>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <h4 className="font-semibold text-base">📈 Identified Trends</h4>
                        <p className="text-muted-foreground">{analysis.trends}</p>
                    </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-base">⚠️ Potential Risks</h4>
                        <p className="text-muted-foreground">{analysis.risks}</p>
                    </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-base">💡 Opportunities</h4>
                        <p className="text-muted-foreground">{analysis.opportunities}</p>
                    </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-base">✅ Recommendations</h4>
                        <p className="text-muted-foreground">{analysis.recommendations}</p>
                    </div>
                </div>
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
