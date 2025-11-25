import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function OrgLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  
  if (!session?.user) {
    redirect("/login")
  }

  if (!session.user.organizationId) {
     return (
        <div className="flex flex-col items-center justify-center h-[60vh] space-y-4 text-center">
            <h1 className="text-2xl font-bold">Aucune organisation</h1>
            <p className="text-muted-foreground">Vous n'êtes rattaché à aucune organisation.</p>
            
            {session.user.role === 'ADMIN' ? (
                <div className="flex flex-col items-center gap-2 mt-4">
                    <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-md border border-amber-200 max-w-md">
                        En tant qu'<strong>Administrateur de la Plateforme</strong>, vous gérez l'ensemble du système. 
                        Cette section "Entreprise" est réservée à la vue d'un membre d'une organisation spécifique.
                    </p>
                    <Button asChild className="mt-2">
                        <Link href="/admin/organizations">
                            Gérer les organisations
                        </Link>
                    </Button>
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">Contactez votre administrateur ou créez une organisation.</p>
            )}
        </div>
    )
  }

  return (
    <div className="flex flex-col space-y-6 p-6">
      {children}
    </div>
  )
}
