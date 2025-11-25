import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { CurriculumEditor } from "@/components/admin/curriculum-editor"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function CourseCurriculumPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params
  const session = await auth()
  
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    // redirect("/dashboard")
  }

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        orderBy: { position: 'asc' },
        include: {
          lessons: {
            orderBy: { position: 'asc' }
          }
        }
      }
    }
  })

  if (!course) notFound()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/courses">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Programme : {course.title}</h1>
          <p className="text-muted-foreground">Gérer les chapitres et les leçons</p>
        </div>
      </div>
      
      <CurriculumEditor courseId={course.id} chapters={course.chapters} />
    </div>
  )
}
