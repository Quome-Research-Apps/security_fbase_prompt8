import { differenceInDays, parseISO } from 'date-fns';
import { Badge } from "@/components/ui/badge";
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
import { getTenants, getPropertyById } from "@/lib/data";

export function LeaseOverview() {
  const tenants = getTenants();
  const today = new Date();

  const upcomingExpirations = tenants
    .map(tenant => ({
      ...tenant,
      daysUntilExpiration: differenceInDays(parseISO(tenant.lease.endDate), today),
    }))
    .filter(tenant => tenant.daysUntilExpiration >= 0 && tenant.daysUntilExpiration <= 120)
    .sort((a, b) => a.daysUntilExpiration - b.daysUntilExpiration);

  const getBadgeVariant = (days: number) => {
    if (days <= 30) return "destructive";
    if (days <= 90) return "secondary";
    return "outline";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Lease Expirations</CardTitle>
        <CardDescription>
          Leases expiring within the next 120 days.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tenant</TableHead>
              <TableHead>Property</TableHead>
              <TableHead className="text-right">Expires In</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {upcomingExpirations.length > 0 ? (
              upcomingExpirations.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell>{tenant.name}</TableCell>
                  <TableCell>
                    {getPropertyById(tenant.propertyId)?.address.street}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getBadgeVariant(tenant.daysUntilExpiration)} className="font-semibold">
                      {tenant.daysUntilExpiration} days
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No upcoming lease expirations.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
