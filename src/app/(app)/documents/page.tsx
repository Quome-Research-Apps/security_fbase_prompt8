import { Download, PlusCircle, UploadCloud } from "lucide-react";
import { getDocuments, getPropertyById } from "@/lib/data";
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

// Since documents are nested in properties, we need to find which property a doc belongs to.
const allDocuments = getDocuments();
const properties = getProperties();
const documentsWithProperty = allDocuments.map(doc => {
    const property = properties.find(p => p.documents.some(d => d.id === doc.id));
    return { ...doc, property };
})


export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Documents" description="Securely store and manage all relevant documents.">
        <Button>
          <UploadCloud className="mr-2" />
          Upload Document
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Document Library</CardTitle>
          <CardDescription>All your important files, accessible anytime.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document Name</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Upload Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documentsWithProperty.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.name}</TableCell>
                    <TableCell>{doc.property ? doc.property.address.street : "N/A"}</TableCell>
                    <TableCell><Badge variant="secondary">{doc.type}</Badge></TableCell>
                    <TableCell>{new Date(doc.uploadDate).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
