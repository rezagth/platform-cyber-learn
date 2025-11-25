import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { redirect } from "next/navigation"
import { CreateOrgDialog } from "@/components/admin/create-org-dialog"
import { JoinOrgButton } from "@/components/admin/join-org-button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default async function OrganizationsPage() {
  const session = await auth()
  
  // Check for ADMIN role
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    redirect("/dashboard")
  }

  const organizations = await prisma.organization.findMany({
    include: {
      _count: {
        select: { users: true, teams: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Organisations</h1>
        <CreateOrgDialog />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nom</TableHead>
              <TableHead>Domaine</TableHead>
              <TableHead>Utilisateurs</TableHead>
              <TableHead>Équipes</TableHead>
              <TableHead>Créé le</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {organizations.map((org) => (
              <TableRow key={org.id}>
                <TableCell className="font-medium">{org.name}</TableCell>
                <TableCell>{org.domain || "-"}</TableCell>
                <TableCell>{org._count.users}</TableCell>
                <TableCell>{org._count.teams}</TableCell>
                <TableCell>
                  {format(new Date(org.createdAt), "d MMMM yyyy", { locale: fr })}
                </TableCell>
                <TableCell className="text-right">
                    <JoinOrgButton orgId={org.id} orgName={org.name} />
                </TableCell>
              </TableRow>
            ))}
            {organizations.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  Aucune organisation trouvée.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
