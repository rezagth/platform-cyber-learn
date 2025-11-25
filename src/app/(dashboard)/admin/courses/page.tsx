import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { CoursesTable } from "@/components/admin/courses-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"

export default async function AdminCoursesPage() {
  const session = await auth()
  
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    // redirect("/dashboard")
  }

  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { chapters: true }
      }
    }
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cours</h1>
          <p className="text-muted-foreground">Gérer le catalogue de formation</p>
        </div>
        <Button asChild>
          <Link href="/admin/courses/new">
            <Plus className="mr-2 h-4 w-4" />
            Nouveau Cours
          </Link>
        </Button>
      </div>
      
      <CoursesTable courses={courses} />
    </div>
  )
}
