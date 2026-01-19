import { PerformanceAnalyzer } from "@/components/analytics/performance-analyzer";
import { PageHeader } from "@/components/page-header";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Performance Analytics Tool"
        description="Leverage AI to analyze property data for trends, risks, and opportunities."
      />
      <PerformanceAnalyzer />
    </div>
  );
}
