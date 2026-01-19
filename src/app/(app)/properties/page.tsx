import { PlusCircle } from "lucide-react";
import { getProperties, getTenantById } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value);
}

export default function PropertiesPage() {
  const properties = getProperties();

  return (
    <div className="space-y-8">
      <PageHeader title="Properties" description="Manage all your properties in one place.">
        <Button>
          <PlusCircle className="mr-2" />
          Add Property
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Property List</CardTitle>
          <CardDescription>A detailed list of your entire real estate portfolio.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Address</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Current Tenant</TableHead>
                <TableHead className="text-right">Monthly Rent</TableHead>
                <TableHead className="text-right">Net Cashflow</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {properties.map((property) => {
                const tenant = property.tenantId ? getTenantById(property.tenantId) : null;
                const netCashFlow = property.financials.monthlyIncome - property.financials.monthlyExpenses;
                return (
                  <TableRow key={property.id}>
                    <TableCell className="font-medium">{property.address.street}</TableCell>
                    <TableCell><Badge variant="outline">{property.type}</Badge></TableCell>
                    <TableCell>{tenant ? tenant.name : <span className="text-muted-foreground">Vacant</span>}</TableCell>
                    <TableCell className="text-right">{tenant ? formatCurrency(tenant.lease.rent) : "N/A"}</TableCell>
                    <TableCell className={`text-right font-semibold ${netCashFlow > 0 ? "text-green-600" : "text-red-600"}`}>{formatCurrency(netCashFlow)}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
