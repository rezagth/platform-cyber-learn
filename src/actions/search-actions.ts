"use server"

import { prisma } from "@/lib/db"

export async function searchContent(query: string) {
  if (!query || query.length < 2) return []

  const courses = await prisma.course.findMany({
    where: {
      OR: [
        { title: { contains: query } }, // SQLite doesn't support mode: 'insensitive' easily without raw query or specific collation, but Prisma usually handles it if configured or we just accept case sensitivity for now.
        { description: { contains: query } }
      ],
      published: true
    },
    take: 5,
    select: {
      id: true,
      title: true,
      slug: true
    }
  })

  const lessons = await prisma.lesson.findMany({
    where: {
      OR: [
        { title: { contains: query } },
        { content: { contains: query } }
      ]
    },
    take: 5,
    include: {
      chapter: {
        include: {
          course: {
            select: {
              slug: true
            }
          }
        }
      }
    }
  })

  return {
    courses,
    lessons: lessons.map(l => ({
      id: l.id,
      title: l.title,
      courseSlug: l.chapter.course.slug,
      chapterTitle: l.chapter.title
    }))
  }
}
