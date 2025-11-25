import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { CreatePolicyDialog } from "@/components/dashboard/org/create-policy-dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"

export default async function PoliciesAdminPage() {
  const session = await auth()
  const orgId = session?.user?.organizationId
  
  if (!orgId) return null

  const policies = await prisma.policy.findMany({
    where: { organizationId: orgId },
    include: {
      _count: {
        select: { signatures: true }
      }
    }
  })

  const totalUsers = await prisma.user.count({
    where: { organizationId: orgId }
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Politiques de Sécurité</h1>
        <CreatePolicyDialog />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Documents actifs</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Titre</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Signatures</TableHead>
                <TableHead>Date de création</TableHead>
                <TableHead className="text-right">Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {policies.map((policy) => (
                <TableRow key={policy.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    {policy.title}
                  </TableCell>
                  <TableCell>{policy.version}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <span className="font-medium">{Math.round((policy._count.signatures / totalUsers) * 100)}%</span>
                        <span className="text-xs text-muted-foreground">({policy._count.signatures}/{totalUsers})</span>
                    </div>
                  </TableCell>
                  <TableCell>{policy.createdAt.toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={policy.isActive ? "default" : "secondary"}>
                        {policy.isActive ? "Actif" : "Archivé"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {policies.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground h-24">
                    Aucune politique définie.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
