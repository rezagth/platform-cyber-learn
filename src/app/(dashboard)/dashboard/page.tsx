import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Trophy, Target, ArrowRight, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { calculateNextLevelXp } from "@/lib/gamification"
import { Progress } from "@/components/ui/progress"

export default async function DashboardPage() {
  const session = await auth()
  
  if (!session?.user?.email) return null

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      achievements: {
        include: { badge: true },
        take: 3,
        orderBy: { earnedAt: 'desc' }
      }
    }
  })

  if (!user) return null

  const nextLevelXp = calculateNextLevelXp(user.level)
  const prevLevelXp = calculateNextLevelXp(user.level - 1)
  const levelProgress = ((user.xp - prevLevelXp) / (nextLevelXp - prevLevelXp)) * 100

  // Find next lesson to resume
  const courses = await prisma.course.findMany({
    where: { published: true },
    include: {
      chapters: {
        orderBy: { position: 'asc' },
        include: {
          lessons: {
            orderBy: { position: 'asc' },
            include: {
              userProgress: {
                where: { userId: user.id }
              }
            }
          }
        }
      }
    }
  })

  let nextLesson = null
  let nextLessonCourse = null
  let nextLessonChapter = null

  // Logic to find the first uncompleted lesson
  for (const course of courses) {
    for (const chapter of course.chapters) {
      for (const lesson of chapter.lessons) {
        if (lesson.userProgress.length === 0 || !lesson.userProgress[0].isCompleted) {
          nextLesson = lesson
          nextLessonChapter = chapter
          nextLessonCourse = course
          break
        }
      }
      if (nextLesson) break
    }
    if (nextLesson) break
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-muted/50 p-6 flex flex-col justify-between relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="h-24 w-24" />
             </div>
             <div className="flex items-center justify-between relative z-10">
                <span className="text-sm font-medium text-muted-foreground">Total XP</span>
                <Zap className="h-4 w-4 text-yellow-500" />
             </div>
             <div className="relative z-10 mt-4">
                <div className="text-3xl font-bold">{user.xp.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Points d'expérience</p>
             </div>
        </div>
        <div className="rounded-xl bg-muted/50 p-6 flex flex-col justify-between relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Target className="h-24 w-24" />
             </div>
             <div className="flex items-center justify-between relative z-10">
                <span className="text-sm font-medium text-muted-foreground">Niveau {user.level}</span>
                <Target className="h-4 w-4 text-blue-500" />
             </div>
             <div className="relative z-10 mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                    <span>{user.xp} XP</span>
                    <span>{nextLevelXp} XP</span>
                </div>
                <Progress value={levelProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">En route vers le niveau {user.level + 1}</p>
             </div>
        </div>
        <div className="rounded-xl bg-muted/50 p-6 flex flex-col justify-between relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Flame className="h-24 w-24" />
             </div>
             <div className="flex items-center justify-between relative z-10">
                <span className="text-sm font-medium text-muted-foreground">Série actuelle</span>
                <Flame className="h-4 w-4 text-orange-500" />
             </div>
             <div className="relative z-10 mt-4">
                <div className="text-3xl font-bold">{user.currentStreak} Jours</div>
                <p className="text-xs text-muted-foreground mt-1">Record: {user.longestStreak} jours</p>
             </div>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl bg-muted/50 p-6">
             <h3 className="font-semibold text-lg mb-4">
                {nextLesson ? "Reprendre la formation" : "Félicitations !"}
             </h3>
             
             {nextLesson ? (
                 <div className="p-4 rounded-lg border bg-background/50 flex items-center justify-between hover:bg-background/80 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Zap className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-medium">{nextLessonCourse?.title}</h4>
                            <p className="text-sm text-muted-foreground">
                                {nextLessonChapter?.title} • {nextLesson.title}
                            </p>
                        </div>
                    </div>
                    <Link href={`/dashboard/courses/${nextLessonCourse?.slug}`}>
                        <Button size="sm" className="gap-2">
                            Reprendre <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                 </div>
             ) : (
                 <div className="text-center py-8">
                    <Trophy className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
                    <h4 className="text-xl font-bold">Vous êtes à jour !</h4>
                    <p className="text-muted-foreground mt-2">Vous avez terminé toutes les leçons disponibles.</p>
                    <Link href="/dashboard/courses" className="mt-4 inline-block">
                        <Button variant="outline">Revoir le catalogue</Button>
                    </Link>
                 </div>
             )}
        </div>

        <div className="col-span-3 rounded-xl bg-muted/50 p-6">
             <h3 className="font-semibold text-lg mb-4">Derniers Badges</h3>
             <div className="space-y-4">
                {user.achievements.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                        <Trophy className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Aucun badge pour le moment.</p>
                        <p className="text-xs">Complétez des cours pour en gagner !</p>
                    </div>
                )}
                {user.achievements.map((achievement: any) => (
                    <div key={achievement.id} className="flex items-center p-3 rounded-lg border bg-background/50">
                        <div className="h-10 w-10 rounded-full bg-yellow-500/10 flex items-center justify-center mr-3">
                            <Trophy className="h-5 w-5 text-yellow-500" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">{achievement.badge.name}</p>
                            <p className="text-xs text-muted-foreground">{new Date(achievement.earnedAt).toLocaleDateString()}</p>
                        </div>
                    </div>
                ))}
             </div>
        </div>
      </div>
    </div>
  )
}

