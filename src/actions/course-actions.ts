'use server'

import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { awardXP, updateStreak, awardBadge } from "@/lib/gamification"

export async function saveProgress(userId: string, lessonId: string, score: number) {
  // 1. Get Lesson details for XP reward
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { quiz: true }
  })
  
  if (!lesson) return { success: false, error: "Lesson not found" }

  // 2. Check if already completed (to avoid duplicate XP for same lesson)
  const existingProgress = await prisma.userProgress.findUnique({
    where: { userId_lessonId: { userId, lessonId } }
  })

  const isFirstCompletion = !existingProgress?.isCompleted

  // 3. Save Progress
  await prisma.userProgress.upsert({
    where: {
      userId_lessonId: {
        userId,
        lessonId
      }
    },
    update: {
      isCompleted: true,
      quizScore: score,
      completedAt: new Date()
    },
    create: {
      userId,
      lessonId,
      isCompleted: true,
      quizScore: score
    }
  })

  // 4. Award XP & Streak
  if (isFirstCompletion) {
    // Base Lesson XP
    await awardXP(userId, lesson.xpReward, "LESSON_COMPLETE", { lessonId })
    
    // Quiz Bonus
    if (lesson.quiz && score >= lesson.quiz.minScore) {
       await awardXP(userId, lesson.quiz.xpReward, "QUIZ_PASSED", { quizId: lesson.quiz.id, score })
       
       if (score === 100) {
         await awardXP(userId, 50, "QUIZ_PERFECT", { quizId: lesson.quiz.id })
         await awardBadge(userId, "PERFECT_SCORE")
       }
    }
    
    // Update Streak
    await updateStreak(userId)
  }

  revalidatePath('/dashboard')
  return { success: true }
}