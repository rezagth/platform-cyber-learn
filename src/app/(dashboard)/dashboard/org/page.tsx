import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, ShieldAlert, CheckCircle, Activity } from "lucide-react"
import { OrgActivityChart } from "@/components/dashboard/org/org-activity-chart"
import { TeamLeaderboard } from "@/components/dashboard/org/team-leaderboard"

export default async function OrgDashboardPage() {
  const session = await auth()
  const orgId = session?.user?.organizationId
  
  if (!orgId) return null

  const org = await prisma.organization.findUnique({
    where: { id: orgId },
    include: {
      users: true,
      teams: {
        include: {
          users: true
        }
      },
      policies: {
        include: {
          userPolicies: true
        }
      }
    }
  })

  if (!org) return <div>Organisation introuvable</div>

  const userCount = org.users.length
  const teamCount = org.teams.length
  
  // Calculate Policy Compliance
  const totalSignaturesRequired = org.policies.length * userCount
  const totalSignatures = org.policies.reduce((acc, policy) => acc + policy.userPolicies.length, 0)
  const complianceRate = totalSignaturesRequired > 0 ? Math.round((totalSignatures / totalSignaturesRequired) * 100) : 100

  // Calculate Team Leaderboard (Avg XP)
  const teamStats = org.teams.map(team => {
    const totalXp = team.users.reduce((acc, user) => acc + user.xp, 0)
    const avgXp = team.users.length > 0 ? totalXp / team.users.length : 0
    return {
      id: team.id,
      name: team.name,
      averageXp: avgXp,
      memberCount: team.users.length
    }
  }).sort((a, b) => b.averageXp - a.averageXp)

  // Chart Data: Users per Team (Simple for now)
  const chartData = org.teams.map(team => ({
    name: team.name,
    total: team.users.length
  }))

  // Mock Risk Score (could be based on quiz failures)
  const riskScore = 85

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">{org.name}</h1>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Score de Sécurité</CardTitle>
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{riskScore}/100</div>
            <p className="text-xs text-muted-foreground">
              Basé sur les résultats des quiz
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilisateurs Actifs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userCount}</div>
            <p className="text-xs text-muted-foreground">
              Dans {teamCount} équipes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Équipes</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teamCount}</div>
            <p className="text-xs text-muted-foreground">
              Groupes de travail
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conformité</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{complianceRate}%</div>
            <p className="text-xs text-muted-foreground">
              Politiques signées
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Répartition des utilisateurs</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OrgActivityChart data={chartData} />
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Classement des Équipes (XP Moyen)</CardTitle>
          </CardHeader>
          <CardContent>
            <TeamLeaderboard teams={teamStats} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

