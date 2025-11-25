"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function addComment(lessonId: string, content: string) {
  const session = await auth()
  if (!session?.user?.email) return { success: false, error: "Unauthorized" }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!user) return { success: false, error: "User not found" }

  try {
    await prisma.comment.create({
      data: {
        content,
        lessonId,
        userId: user.id
      }
    })
    
    revalidatePath(`/dashboard/courses/[slug]`) // Ideally we'd know the slug, but this might not work perfectly without it. 
    // We can return the new comment and update client-side or just revalidate the specific path if passed.
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to add comment" }
  }
}

export async function deleteComment(commentId: string) {
  const session = await auth()
  if (!session?.user?.email) return { success: false, error: "Unauthorized" }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!user) return { success: false, error: "User not found" }

  try {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId }
    })

    if (!comment) return { success: false, error: "Comment not found" }

    if (comment.userId !== user.id && user.role !== "ADMIN") {
      return { success: false, error: "Unauthorized" }
    }

    await prisma.comment.delete({
      where: { id: commentId }
    })

    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to delete comment" }
  }
}
