import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Award, CheckCircle } from "lucide-react"
import Link from "next/link"

export default async function ProfilePage() {
    const session = await auth()
    if (!session?.user?.id) return null

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: {
            organization: true,
            team: true,
            userProgress: {
                where: { isCompleted: true },
                include: {
                    lesson: {
                        include: {
                            chapter: {
                                include: {
                                    course: true
                                }
                            }
                        }
                    }
                }
            }
        }
    })

    if (!user) return null

    // Group progress by course to check for completion
    const courseProgress = new Map<string, { title: string, slug: string, completed: number, total: number, id: string }>()

    // We need to fetch all courses to know total lessons
    const allCourses = await prisma.course.findMany({
        include: {
            chapters: {
                include: {
                    lessons: true
                }
            }
        }
    })

    allCourses.forEach(course => {
        const totalLessons = course.chapters.reduce((acc, c) => acc + c.lessons.length, 0)
        courseProgress.set(course.id, {
            id: course.id,
            title: course.title,
            slug: course.slug,
            completed: 0,
            total: totalLessons
        })
    })

    user.userProgress.forEach(p => {
        const courseId = p.lesson.chapter.courseId
        const current = courseProgress.get(courseId)
        if (current) {
            current.completed += 1
        }
    })

    const completedCourses = Array.from(courseProgress.values()).filter(c => c.completed === c.total && c.total > 0)

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
                    {user.name?.[0]}
                </div>
                <div>
                    <h1 className="text-3xl font-bold">{user.name}</h1>
                    <p className="text-muted-foreground">{user.email}</p>
                    <div className="flex gap-2 mt-2">
                        {user.organization && <Badge variant="outline">{user.organization.name}</Badge>}
                        {user.team && <Badge variant="secondary">{user.team.name}</Badge>}
                        <Badge className="bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20 border-yellow-200">Niveau {user.level}</Badge>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Statistiques</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                            <span className="text-muted-foreground">XP Total</span>
                            <span className="font-bold text-xl">{user.xp}</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2">
                            <span className="text-muted-foreground">Série actuelle</span>
                            <span className="font-bold text-xl">{user.currentStreak} jours</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2">
                            <span className="text-muted-foreground">Leçons terminées</span>
                            <span className="font-bold text-xl">{user.userProgress.length}</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Award className="h-5 w-5 text-blue-500" />
                            Certifications
                        </CardTitle>
                        <CardDescription>Téléchargez vos certificats pour les cours complétés.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {completedCourses.length > 0 ? (
                            completedCourses.map(course => (
                                <div key={course.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                        <span className="font-medium">{course.title}</span>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={`/api/certificate/${course.id}`} target="_blank">
                                            <Download className="mr-2 h-4 w-4" />
                                            PDF
                                        </Link>
                                    </Button>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-6 text-muted-foreground">
                                Aucun cours terminé pour le moment.
                            </div>
                        )}
                    </CardContent>
                    {completedCourses.length === 0 && (
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href="/dashboard/courses">Commencer un cours</Link>
                            </Button>
                        </CardFooter>
                    )}
                </Card>
            </div>
        </div>
    )
}
