import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default async function InvitePage({ params }: { params: { token: string } }) {
  const session = await auth()
  const { token } = params

  const invite = await prisma.organizationInvite.findUnique({
    where: { token },
    include: { organization: true }
  })

  if (!invite) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Card className="w-[400px]">
          <CardHeader>
            <CardTitle className="text-red-500">Invitation invalide</CardTitle>
            <CardDescription>Ce lien d'invitation n'existe pas ou a expiré.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/">Retour à l'accueil</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  if (new Date() > invite.expires) {
    return (
        <div className="flex h-screen items-center justify-center">
          <Card className="w-[400px]">
            <CardHeader>
              <CardTitle className="text-red-500">Invitation expirée</CardTitle>
              <CardDescription>Ce lien d'invitation a expiré.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="/">Retour à l'accueil</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      )
  }

  // If user is not logged in, redirect to register with token
  if (!session?.user) {
    redirect(`/register?invite=${token}`)
  }

  // If user is logged in, accept invite
  // Check if user is already in an org
  if (session.user.organizationId) {
     if (session.user.organizationId === invite.organizationId) {
        redirect("/dashboard/org")
     }
     // Handle case where user is in another org? For now, just show error or allow switch?
     // Let's assume simple case: user joins this org (leaving previous one if any, or error)
  }

  // Accept invite action
  async function acceptInvite() {
    "use server"
    const session = await auth()
    if (!session?.user?.id || !invite) return

    await prisma.$transaction([
        prisma.user.update({
            where: { id: session.user.id },
            data: {
                organizationId: invite.organizationId,
                role: invite.role
            }
        }),
        prisma.organizationInvite.delete({
            where: { id: invite.id }
        })
    ])
    redirect("/dashboard/org")
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Rejoindre {invite.organization.name}</CardTitle>
          <CardDescription>
            Vous avez été invité à rejoindre l'organisation <strong>{invite.organization.name}</strong> en tant que {invite.role}.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                    {invite.organization.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                    <p className="font-medium">{invite.email}</p>
                    <p className="text-sm text-muted-foreground">Connecté en tant que {session.user.email}</p>
                </div>
            </div>
        </CardContent>
        <CardFooter>
          <form action={acceptInvite} className="w-full">
            <Button type="submit" className="w-full">
              Accepter l'invitation
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  )
}
