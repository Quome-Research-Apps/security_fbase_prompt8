import Image from "next/image";
import { getProperties, getTenantById } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "../page-header";

function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
}

export function PropertyOverview() {
  const properties = getProperties();

  return (
    <div className="space-y-4">
        <PageHeader title="Property Overview" description="A high-level summary of each property in your portfolio."/>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => {
            const tenant = property.tenantId ? getTenantById(property.tenantId) : null;
            const netCashFlow = property.financials.monthlyIncome - property.financials.monthlyExpenses;

            return (
            <Card key={property.id} className="overflow-hidden flex flex-col">
                <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                        <Image
                        src={property.imageUrl}
                        alt={`Image of ${property.address.street}`}
                        fill
                        className="object-cover"
                        data-ai-hint={property.imageHint}
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                <Badge variant="outline" className="mb-2">{property.type}</Badge>
                <CardTitle className="text-lg font-bold font-headline mb-1">
                    {property.address.street}
                </CardTitle>
                <CardDescription>
                    {property.address.city}, {property.address.state} {property.address.zip}
                </CardDescription>

                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="font-semibold text-muted-foreground">Tenant</p>
                        <p>{tenant ? tenant.name : "Vacant"}</p>
                    </div>
                     <div>
                        <p className="font-semibold text-muted-foreground">Lease End</p>
                        <p>{tenant ? new Date(tenant.lease.endDate).toLocaleDateString() : "N/A"}</p>
                    </div>
                </div>

                </CardContent>
                <CardFooter className="bg-muted/50 p-4 flex justify-between items-center font-semibold">
                <span>Net Monthly Cash Flow</span>
                <span className={netCashFlow > 0 ? "text-green-600" : "text-red-600"}>
                    {formatCurrency(netCashFlow)}
                </span>
                </CardFooter>
            </Card>
            );
        })}
        </div>
    </div>
  );
}
