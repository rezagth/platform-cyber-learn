"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"

// --- User Management ---

export async function updateUserRole(userId: string, role: string) {
  const session = await auth()
  // Check if current user is admin
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    await prisma.user.update({
      where: { id: userId },
      data: { role }
    })
    revalidatePath("/admin/users")
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to update user" }
  }
}

export async function deleteUser(userId: string) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    await prisma.user.delete({
      where: { id: userId }
    })
    revalidatePath("/admin/users")
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to delete user" }
  }
}

export async function assignUserToOrganization(userId: string, organizationId: string | null) {
  console.log("assignUserToOrganization called", { userId, organizationId })
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN" && currentUser?.role !== "ORG_ADMIN") {
    console.log("Unauthorized access attempt", currentUser)
    return { success: false, error: "Unauthorized" }
  }

  try {
    await prisma.user.update({
      where: { id: userId },
      data: { 
        organizationId: organizationId,
        teamId: null // Reset team when changing org
      }
    })
    revalidatePath("/admin/users")
    return { success: true }
  } catch (error) {
    console.error("Error assigning user to org:", error)
    return { success: false, error: "Failed to update user organization" }
  }
}

// --- Course Management ---

export async function createCourse(data: { title: string; slug: string; description: string; price: number; isPro: boolean }) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    await prisma.course.create({
      data: {
        ...data,
        published: false
      }
    })
    revalidatePath("/admin/courses")
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to create course" }
  }
}

export async function toggleCoursePublish(courseId: string, isPublished: boolean) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    await prisma.course.update({
      where: { id: courseId },
      data: { published: isPublished }
    })
    revalidatePath("/admin/courses")
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to update course" }
  }
}

export async function updateCourse(courseId: string, data: { title: string; slug: string; description: string; price: number; isPro: boolean }) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    await prisma.course.update({
      where: { id: courseId },
      data: data
    })
    revalidatePath("/admin/courses")
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to update course" }
  }
}

export async function deleteCourse(courseId: string) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    await prisma.course.delete({
      where: { id: courseId }
    })
    revalidatePath("/admin/courses")
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to delete course" }
  }
}

// --- Curriculum Management ---

export async function createChapter(courseId: string, title: string) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    const lastChapter = await prisma.chapter.findFirst({
      where: { courseId },
      orderBy: { position: 'desc' }
    })

    const newPosition = lastChapter ? lastChapter.position + 1 : 1

    await prisma.chapter.create({
      data: {
        title,
        courseId,
        position: newPosition
      }
    })
    revalidatePath(`/admin/courses/${courseId}/curriculum`)
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to create chapter" }
  }
}

export async function createLesson(chapterId: string, title: string, courseId: string) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" }
  }

  try {
    const lastLesson = await prisma.lesson.findFirst({
      where: { chapterId },
      orderBy: { position: 'desc' }
    })

    const newPosition = lastLesson ? lastLesson.position + 1 : 1

    await prisma.lesson.create({
      data: {
        title,
        chapterId,
        position: newPosition,
        content: "Contenu de la leçon..."
      }
    })
    revalidatePath(`/admin/courses/${courseId}/curriculum`)
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to create lesson" }
  }
}
