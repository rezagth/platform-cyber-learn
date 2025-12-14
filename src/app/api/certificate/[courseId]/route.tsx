import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { CertificatePDF } from "@/components/certificate/certificate-pdf"
import { renderToStream } from "@react-pdf/renderer"
import { NextResponse } from "next/server"

export async function GET(
  req: Request,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  const { courseId } = await params

  // Verify course completion
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        include: {
          lessons: true
        }
      }
    }
  })

  if (!course) {
    return new NextResponse("Course not found", { status: 404 })
  }

  // Check if user completed all lessons
  const totalLessons = course.chapters.reduce((acc, chapter) => acc + chapter.lessons.length, 0)

  const completedLessons = await prisma.userProgress.count({
    where: {
      userId: session.user.id,
      isCompleted: true,
      lesson: {
        chapter: {
          courseId: courseId
        }
      }
    }
  })

  // Allow download if completed or if user is admin (for testing)
  if (completedLessons < totalLessons && session.user.role !== 'ADMIN') {
    return new NextResponse("Course not completed", { status: 403 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { organization: true }
  })

  if (!user) return new NextResponse("User not found", { status: 404 })

  const stream = await renderToStream(
    <CertificatePDF
      userName={user.name || "Utilisateur"}
      courseTitle={course.title}
      completionDate={new Date()}
      organizationName={user.organization?.name}
    />
  )

  return new NextResponse(stream as any, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="certificat-${course.slug}.pdf"`,
    },
  })
}
