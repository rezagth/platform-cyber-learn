import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Trophy, Medal, Crown } from "lucide-react"

export default async function LeaderboardPage() {
  const session = await auth()
  
  const topUsers = await prisma.user.findMany({
    take: 10,
    orderBy: {
      xp: 'desc'
    },
    select: {
      id: true,
      name: true,
      image: true,
      xp: true,
      level: true
    }
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Classement</h1>
        <p className="text-muted-foreground">Les meilleurs cyber-combattants de la plateforme.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Top 10 Global
          </CardTitle>
          <CardDescription>Mis à jour en temps réel</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topUsers.map((user, index) => (
              <div 
                key={user.id} 
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  session?.user?.email === user.id ? "bg-primary/5 border-primary/20" : "bg-card"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8 font-bold text-muted-foreground">
                    {index === 0 && <Crown className="h-6 w-6 text-yellow-500" />}
                    {index === 1 && <Medal className="h-6 w-6 text-gray-400" />}
                    {index === 2 && <Medal className="h-6 w-6 text-amber-600" />}
                    {index > 2 && `#${index + 1}`}
                  </div>
                  <Avatar>
                    <AvatarImage src={user.image || ""} />
                    <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">Niveau {user.level}</p>
                  </div>
                </div>
                <div className="font-bold text-lg">
                  {user.xp.toLocaleString()} XP
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
