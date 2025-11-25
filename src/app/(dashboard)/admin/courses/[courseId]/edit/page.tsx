import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { CourseForm } from "@/components/admin/course-form"
import { notFound } from "next/navigation"

export default async function EditCoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params
  const session = await auth()
  
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    // redirect("/dashboard")
  }

  const course = await prisma.course.findUnique({
    where: { id: courseId }
  })

  if (!course) notFound()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Modifier le cours</h1>
        <p className="text-muted-foreground">Mettre à jour les informations du cours</p>
      </div>
      
      <CourseForm initialData={course} />
    </div>
  )
}
