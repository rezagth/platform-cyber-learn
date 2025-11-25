import { prisma } from "@/lib/db"

export const LEVEL_CURVE = 100 // XP required for level 1 -> 2. Increases by factor? Or linear?
// Let's use a simple quadratic curve: XP = Level^2 * 100
// Level = sqrt(XP / 100)

export function calculateLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1
}

export function calculateNextLevelXp(level: number): number {
  return Math.pow(level, 2) * 100
}

export async function updateStreak(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { currentStreak: true, lastActiveAt: true, longestStreak: true }
  })

  if (!user) return

  const now = new Date()
  const lastActive = new Date(user.lastActiveAt)
  
  // Reset time part to compare dates only
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const lastActiveDate = new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate())
  
  const diffTime = Math.abs(today.getTime() - lastActiveDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  let newStreak = user.currentStreak

  if (diffDays === 0) {
    // Already active today, do nothing
    return
  } else if (diffDays === 1) {
    // Active yesterday, increment streak
    newStreak += 1
  } else {
    // Missed a day, reset streak
    newStreak = 1
  }

  const newLongestStreak = Math.max(newStreak, user.longestStreak)

  await prisma.user.update({
    where: { id: userId },
    data: {
      currentStreak: newStreak,
      longestStreak: newLongestStreak,
      lastActiveAt: now
    }
  })
  
  // Check for streak badges
  if (newStreak === 3) await awardBadge(userId, "STREAK_3")
  if (newStreak === 7) await awardBadge(userId, "STREAK_7")
  if (newStreak === 30) await awardBadge(userId, "STREAK_30")
}

export async function awardXP(userId: string, amount: number, source: string, details?: any) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { xp: true, level: true }
  })

  if (!user) return

  const newXP = user.xp + amount
  const newLevel = calculateLevel(newXP)
  
  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        xp: newXP,
        level: newLevel
      }
    }),
    prisma.xpTransaction.create({
      data: {
        userId,
        amount,
        source,
        details: details ? JSON.stringify(details) : undefined
      }
    })
  ])

  return { newXP, newLevel, levelUp: newLevel > user.level }
}

export async function awardBadge(userId: string, badgeId: string) {
  // Check if badge exists
  const badge = await prisma.badge.findFirst({
    where: { criteria: badgeId } // Using criteria as a code for now
  })
  
  if (!badge) return

  // Check if user already has it
  const existing = await prisma.userBadge.findUnique({
    where: {
      userId_badgeId: {
        userId,
        badgeId: badge.id
      }
    }
  })

  if (existing) return

  await prisma.userBadge.create({
    data: {
      userId,
      badgeId: badge.id
    }
  })
  
  // Award XP for badge?
  await awardXP(userId, 500, "BADGE_EARNED", { badgeId: badge.id })
}
