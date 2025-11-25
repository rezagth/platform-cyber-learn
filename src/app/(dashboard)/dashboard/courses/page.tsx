import { prisma } from "@/lib/db"
import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { BookOpen, CheckCircle, PlayCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export default async function CoursesPage() {
  const session = await auth()
  const userId = session?.user?.id

  const courses = await prisma.course.findMany({
    where: { published: true },
    include: { 
      chapters: {
        include: {
          lessons: {
            include: {
              userProgress: {
                where: { userId: userId }
              }
            }
          }
        }
      }
    }
  })

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <h2 className="text-3xl font-bold tracking-tight">Catalogue des Formations</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          // Calculate Progress
          const allLessons = course.chapters.flatMap(c => c.lessons)
          const totalLessons = allLessons.length
          const completedLessons = allLessons.filter(l => l.userProgress.length > 0 && l.userProgress[0].isCompleted).length
          const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0
          const isCompleted = progress === 100
          const isStarted = progress > 0

          return (
            <Card key={course.id} className="flex flex-col bg-muted/50 overflow-hidden group hover:shadow-md transition-all">
              <div className="relative h-40 w-full bg-zinc-900">
                 {/* Image */}
                 {course.imageUrl ? (
                    <Image 
                      src={course.imageUrl} 
                      alt={course.title}
                      fill
                      className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      unoptimized
                    />
                 ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
                 )}
                 <div className="absolute top-2 right-2 z-10">
                    {isCompleted && <Badge className="bg-green-500 hover:bg-green-600">Terminé</Badge>}
                    {!isCompleted && isStarted && <Badge variant="secondary">En cours</Badge>}
                 </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl line-clamp-1">{course.title}</CardTitle>
                <CardDescription className="line-clamp-2 h-10">{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-end gap-4">
                <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progression</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                </div>
                
                <div className="flex items-center text-sm text-muted-foreground">
                  <BookOpen className="mr-2 h-4 w-4" />
                  {course.chapters.length} Chapitres • {totalLessons} Leçons
                </div>
                
                <Link href={`/dashboard/courses/${course.slug}`}>
                  <Button className="w-full gap-2" variant={isCompleted ? "outline" : "default"}>
                    {isCompleted ? (
                        <>
                            <CheckCircle className="h-4 w-4" /> Revoir
                        </>
                    ) : isStarted ? (
                        <>
                            <PlayCircle className="h-4 w-4" /> Reprendre
                        </>
                    ) : (
                        "Commencer"
                    )}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}