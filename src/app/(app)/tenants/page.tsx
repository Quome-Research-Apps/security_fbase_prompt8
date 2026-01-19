import { PlusCircle } from "lucide-react";
import { getTenants, getPropertyById } from "@/lib/data";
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
import { differenceInDays, parseISO } from "date-fns";

function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
}

export default function TenantsPage() {
  const tenants = getTenants();
  const today = new Date();

  return (
    <div className="space-y-8">
      <PageHeader title="Tenants" description="Manage all your tenants and their leases.">
        <Button>
          <PlusCircle className="mr-2" />
          Add Tenant
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Tenant List</CardTitle>
          <CardDescription>A complete list of current tenants in your properties.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Lease End Date</TableHead>
                <TableHead className="text-right">Monthly Rent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tenants.map((tenant) => {
                const property = getPropertyById(tenant.propertyId);
                const daysUntilExpiration = differenceInDays(parseISO(tenant.lease.endDate), today);
                
                const getBadgeVariant = (days: number) => {
                  if (days <= 0) return "destructive";
                  if (days <= 90) return "secondary";
                  return "outline";
                };

                return (
                  <TableRow key={tenant.id}>
                    <TableCell className="font-medium">{tenant.name}</TableCell>
                    <TableCell>{property ? property.address.street : "N/A"}</TableCell>
                    <TableCell>
                      <Badge variant={getBadgeVariant(daysUntilExpiration)}>
                        {new Date(tenant.lease.endDate).toLocaleDateString()}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(tenant.lease.rent)}</TableCell>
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
