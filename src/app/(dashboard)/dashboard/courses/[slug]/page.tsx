import { prisma } from "@/lib/db"
import { notFound } from "next/navigation"
import CoursePlayer from "@/components/courses/course-player"
import { auth } from "@/lib/auth"

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const session = await auth()
  if (!session?.user?.email) return null

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      chapters: {
        include: {
          lessons: {
            include: {
              quiz: {
                include: {
                  questions: {
                    include: { options: true }
                  }
                }
              },
              comments: {
                include: {
                  user: {
                    select: {
                      id: true,
                      name: true,
                      image: true
                    }
                  }
                },
                orderBy: {
                  createdAt: 'desc'
                }
              }
            }
          }
        },
        orderBy: { position: 'asc' }
      }
    }
  })

  if (!course) notFound()

  // Fetch user progress
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true }
  })

  if (!user) return notFound()

  const progress = await prisma.userProgress.findMany({
    where: {
      userId: user.id,
      lesson: { chapter: { courseId: course.id } }
    }
  })

  return <CoursePlayer course={course} initialProgress={progress} userId={user.id} />
}