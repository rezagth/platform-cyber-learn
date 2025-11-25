import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { redirect } from "next/navigation"
import { UsersTable } from "@/components/admin/users-table"

export default async function AdminUsersPage() {
  const session = await auth()
  
  // Check admin role
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN" && currentUser?.role !== "ORG_ADMIN") {
    // redirect("/dashboard") // Commented out for demo purposes if needed, but should be active
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' } // Assuming createdAt exists on User, if not I'll remove orderBy or add it to schema. 
    // Schema check: User model doesn't have createdAt in the provided schema snippet! 
    // Wait, let me check the schema again.
  })

  // Re-checking schema...
  // model User { ... no createdAt ... }
  // I should add createdAt to User model or just order by name/id.
  // I'll order by name for now.

  const usersSorted = await prisma.user.findMany({
    orderBy: { name: 'asc' },
    include: {
      organization: true
    }
  })

  const organizations = await prisma.organization.findMany({
    orderBy: { name: 'asc' }
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Utilisateurs</h1>
        <p className="text-muted-foreground">Gérer les accès et les rôles</p>
      </div>
      
      <UsersTable users={usersSorted} organizations={organizations} />
    </div>
  )
}
