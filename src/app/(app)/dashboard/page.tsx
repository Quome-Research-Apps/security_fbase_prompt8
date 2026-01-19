import { PlusCircle } from "lucide-react";
import { FinancialSummary } from "@/components/dashboard/financial-summary";
import { LeaseOverview } from "@/components/dashboard/lease-overview";
import { PropertyOverview } from "@/components/dashboard/property-overview";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Dashboard" description="Welcome to your Portfolio Command Center.">
        <Button>
          <PlusCircle className="mr-2" />
          Add Property
        </Button>
      </PageHeader>
      <FinancialSummary />
      <div className="grid gap-8 xl:grid-cols-2">
        <LeaseOverview />
        {/* Placeholder for another potential summary card */}
      </div>
      <PropertyOverview />
    </div>
  );
}
