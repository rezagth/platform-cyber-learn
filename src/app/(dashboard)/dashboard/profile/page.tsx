import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Download, Trophy } from "lucide-react"

import { ActivityGraph } from "@/components/dashboard/activity-graph"
import { Activity } from "lucide-react"

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user?.email) return null

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      achievements: {
        include: { badge: true }
      },
      xpHistory: {
        orderBy: { createdAt: 'desc' },
        take: 365 // Get enough history for the graph
      }
    }
  })

  if (!user) return null

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
      <div className="flex items-center space-x-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={user.image || ""} />
          <AvatarFallback className="text-2xl">{user.name?.[0]}</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-3xl font-bold">{user.name}</h2>
          <p className="text-muted-foreground">{user.email}</p>
          <div className="flex items-center mt-2 space-x-2">
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20">
              Niveau {user.level}
            </span>
            <span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded border border-yellow-500/20">
              {user.xp} XP
            </span>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Activité
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityGraph data={user.xpHistory} />
        </CardContent>
      </Card>

      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
            Badges & Certificats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {user.achievements.map((achievement: any) => (
              <div key={achievement.id} className="flex flex-col items-center p-4 bg-background/50 rounded-lg border">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center mb-2 shadow-lg shadow-orange-500/20">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <p className="font-semibold text-center">{achievement.badge.name}</p>
                <p className="text-xs text-muted-foreground text-center mt-1">{achievement.badge.description}</p>
              </div>
            ))}
            {user.achievements.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground py-8">
                Complétez des formations pour gagner des badges !
              </p>
            )}
          </div>
          
          <div className="mt-8 pt-8 border-t">
            <h3 className="text-lg font-semibold mb-4">Certificats de réussite</h3>
            <div className="flex items-center justify-between p-4 bg-background/50 rounded border">
              <div>
                <p className="font-medium">Certificat Cyber Initié</p>
                <p className="text-xs text-muted-foreground">Délivré le {new Date().toLocaleDateString()}</p>
              </div>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Télécharger PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}