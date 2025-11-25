"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Shield, Trash, Building2 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { updateUserRole, deleteUser } from "@/actions/admin-actions"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import { AssignOrgDialog } from "./assign-org-dialog"

interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  role: string
  isPro: boolean
  createdAt?: Date
  organizationId?: string | null
  organization?: {
    id: string
    name: string
  } | null
}

interface UsersTableProps {
  users: User[]
  organizations: { id: string; name: string }[]
}

export function UsersTable({ users, organizations }: UsersTableProps) {
  const router = useRouter()
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isAssignOrgOpen, setIsAssignOrgOpen] = useState(false)

  const handleRoleUpdate = async (userId: string, newRole: string) => {
    const result = await updateUserRole(userId, newRole)
    if (result.success) {
      toast.success(`Rôle mis à jour : ${newRole}`)
      router.refresh()
    } else {
      toast.error("Erreur lors de la mise à jour")
    }
  }

  const handleDelete = async (userId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) return
    
    const result = await deleteUser(userId)
    if (result.success) {
      toast.success("Utilisateur supprimé")
      router.refresh()
    } else {
      toast.error("Erreur lors de la suppression")
    }
  }

  const handleAssignOrg = (user: User) => {
    setSelectedUser(user)
    setIsAssignOrgOpen(true)
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[250px]">Utilisateur</TableHead>
            <TableHead>Organisation</TableHead>
            <TableHead>Rôle</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.image || ""} />
                    <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span>{user.name}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                {user.organization ? (
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span>{user.organization.name}</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm italic">Indépendant</span>
                )}
              </TableCell>
              <TableCell>
                <Badge variant={user.role === "ADMIN" ? "destructive" : "secondary"}>
                  {user.role}
                </Badge>
              </TableCell>
              <TableCell>
                {user.isPro && <Badge className="bg-gradient-to-r from-blue-600 to-violet-600 border-0">PRO</Badge>}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigator.clipboard.writeText(user.id)}>
                      Copier ID
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleAssignOrg(user)}>
                      <Building2 className="mr-2 h-4 w-4" />
                      Gérer Organisation
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleRoleUpdate(user.id, user.role === "ADMIN" ? "USER" : "ADMIN")}>
                      <Shield className="mr-2 h-4 w-4" />
                      {user.role === "ADMIN" ? "Rétrograder User" : "Promouvoir Admin"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(user.id)}>
                      <Trash className="mr-2 h-4 w-4" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selectedUser && (
        <AssignOrgDialog
          userId={selectedUser.id}
          currentOrgId={selectedUser.organizationId}
          organizations={organizations}
          open={isAssignOrgOpen}
          onOpenChange={setIsAssignOrgOpen}
        />
      )}
    </div>
  )
}
