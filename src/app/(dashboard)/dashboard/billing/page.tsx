import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Download, History } from "lucide-react"

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-6 p-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Facturation</h1>
        <p className="text-muted-foreground">
          Gérez votre abonnement et vos moyens de paiement.
        </p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Abonnement actuel</CardTitle>
              <CardDescription>Vous êtes sur le plan Gratuit.</CardDescription>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-1">Gratuit</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg flex items-center justify-between">
            <div>
              <p className="font-medium">Passer à Pro</p>
              <p className="text-sm text-muted-foreground">Débloquez tous les cours et certificats.</p>
            </div>
            <Button>Voir les offres</Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Moyens de paiement</CardTitle>
          <CardDescription>Gérez vos cartes bancaires.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-4 border-2 border-dashed rounded-lg">
            <div className="bg-muted p-4 rounded-full">
              <CreditCard className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium">Aucun moyen de paiement</p>
              <p className="text-sm text-muted-foreground">Ajoutez une carte pour passer à Pro.</p>
            </div>
            <Button variant="outline">Ajouter une carte</Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoice History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Historique des factures
          </CardTitle>
          <CardDescription>Téléchargez vos anciennes factures.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground text-center py-8">
            Aucune facture disponible pour le moment.
          </div>
          {/* Example of invoice row (hidden for now)
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Facture #INV-2024-001</p>
                <p className="text-sm text-muted-foreground">23 Nov 2024 • 9.99€</p>
              </div>
              <Button variant="ghost" size="icon">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
          */}
        </CardContent>
      </Card>
    </div>
  )
}
