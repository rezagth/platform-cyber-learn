import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Medal, Crown, Users, Building2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default async function LeaderboardPage() {
  const session = await auth()
  const orgId = session?.user?.organizationId
  
  const topUsers = await prisma.user.findMany({
    take: 20,
    orderBy: {
      xp: 'desc'
    },
    include: {
      team: true,
      organization: true
    }
  })

  let teamRankings: any[] = []

  if (orgId) {
    const teams = await prisma.team.findMany({
      where: { organizationId: orgId },
      include: {
        users: {
          select: { xp: true }
        }
      }
    })

    teamRankings = teams.map(team => {
      const totalXp = team.users.reduce((acc, user) => acc + user.xp, 0)
      const averageXp = team.users.length > 0 ? Math.round(totalXp / team.users.length) : 0
      return {
        id: team.id,
        name: team.name,
        memberCount: team.users.length,
        averageXp
      }
    }).sort((a, b) => b.averageXp - a.averageXp)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Classement</h1>
        <p className="text-muted-foreground">Les meilleurs cyber-combattants de la plateforme.</p>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="teams" disabled={!orgId}>Équipes {orgId ? "" : "(N/A)"}</TabsTrigger>
        </TabsList>
        
        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Top Utilisateurs
              </CardTitle>
              <CardDescription>Classement global de la plateforme</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topUsers.map((user, index) => (
                  <div 
                    key={user.id} 
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      session?.user?.email === user.email ? "bg-primary/5 border-primary/20" : "bg-card"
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
                        <div className="flex items-center gap-2">
                            <p className="font-medium">{user.name}</p>
                            {user.organization && (
                                <Badge variant="outline" className="text-[10px] h-5">
                                    {user.organization.name}
                                </Badge>
                            )}
                        </div>
                        <p className="text-xs text-muted-foreground">Niveau {user.level} {user.team ? `• ${user.team.name}` : ''}</p>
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
        </TabsContent>

        <TabsContent value="teams" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-blue-500" />
                Classement des Équipes
              </CardTitle>
              <CardDescription>Moyenne d'XP par membre (Organisation interne)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamRankings.length > 0 ? (
                    teamRankings.map((team, index) => (
                    <div 
                        key={team.id} 
                        className="flex items-center justify-between p-4 rounded-lg border bg-card"
                    >
                        <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-8 font-bold text-muted-foreground">
                            {index === 0 && <Crown className="h-6 w-6 text-yellow-500" />}
                            {index === 1 && <Medal className="h-6 w-6 text-gray-400" />}
                            {index === 2 && <Medal className="h-6 w-6 text-amber-600" />}
                            {index > 2 && `#${index + 1}`}
                        </div>
                        <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                            <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <p className="font-medium">{team.name}</p>
                            <p className="text-xs text-muted-foreground">{team.memberCount} membres</p>
                        </div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-lg">{team.averageXp.toLocaleString()} XP</div>
                            <p className="text-xs text-muted-foreground">Moyenne</p>
                        </div>
                    </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-muted-foreground">
                        Aucune équipe trouvée dans votre organisation.
                    </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
