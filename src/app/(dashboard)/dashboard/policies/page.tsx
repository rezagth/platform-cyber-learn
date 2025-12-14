import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { SignPolicyDialog } from "@/components/dashboard/sign-policy-dialog"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock } from "lucide-react"

export default async function UserPoliciesPage() {
  const session = await auth()
  const userId = session?.user?.id
  const orgId = session?.user?.organizationId
  
  if (!userId) return <div>Non connecté</div>
  
  if (!orgId) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4 text-center">
        <h1 className="text-2xl font-bold">Aucune organisation</h1>
        <p className="text-muted-foreground max-w-md">
          Vous n'êtes rattaché à aucune organisation. Cette page sert à consulter et signer les documents internes de votre entreprise.
        </p>
        {session.user.role === 'ADMIN' && (
            <p className="text-sm text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
                Note : En tant qu'administrateur de la plateforme, vous devez rejoindre une organisation pour tester cette fonctionnalité.
            </p>
        )}
      </div>
    )
  }

  // Get all active policies for the org
  const policies = await prisma.policy.findMany({
    where: { 
        organizationId: orgId,
        isActive: true
    },
    include: {
        userPolicies: {
            where: { userId }
        }
    }
  })

  const pendingPolicies = policies.filter(p => p.userPolicies.length === 0)
  const signedPolicies = policies.filter(p => p.userPolicies.length > 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Mes Documents</h1>
        <p className="text-muted-foreground">Consultez et signez les politiques de sécurité de votre entreprise.</p>
      </div>

      {pendingPolicies.length > 0 && (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center text-amber-600 dark:text-amber-500">
                <Clock className="mr-2 h-5 w-5" />
                À signer ({pendingPolicies.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pendingPolicies.map(policy => (
                    <Card key={policy.id} className="border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/10">
                        <CardHeader>
                            <CardTitle>{policy.title}</CardTitle>
                            <CardDescription>Version {policy.version}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <SignPolicyDialog policy={policy} />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center text-green-600 dark:text-green-500">
            <CheckCircle className="mr-2 h-5 w-5" />
            Signés ({signedPolicies.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {signedPolicies.map(policy => (
                <Card key={policy.id} className="opacity-75 hover:opacity-100 transition-opacity">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <CardTitle className="text-base">{policy.title}</CardTitle>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Signé</Badge>
                        </div>
                        <CardDescription>
                            Le {policy.userPolicies[0].signedAt.toLocaleDateString()}
                        </CardDescription>
                    </CardHeader>
                </Card>
            ))}
             {signedPolicies.length === 0 && (
                <p className="text-muted-foreground text-sm col-span-3">Aucun document signé pour le moment.</p>
            )}
        </div>
      </div>
    </div>
  )
}
