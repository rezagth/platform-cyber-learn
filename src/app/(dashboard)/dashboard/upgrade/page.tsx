import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Sparkles, Zap } from "lucide-react"

import { UpgradeButton } from "@/components/dashboard/upgrade-button"

export default function UpgradePage() {
  return (
    <div className="flex flex-col gap-6 p-6 max-w-5xl mx-auto">
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Passez à la vitesse supérieure</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Débloquez tout le potentiel de CyberPlatform avec notre offre Pro.
          Accédez à des contenus exclusifs et certifiez vos compétences.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Free Plan */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-2xl">Gratuit</CardTitle>
            <CardDescription>Pour découvrir les bases de la cybersécurité.</CardDescription>
            <div className="mt-4 text-4xl font-bold">0€ <span className="text-lg font-normal text-muted-foreground">/mois</span></div>
          </CardHeader>
          <CardContent className="flex-1">
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Accès aux cours d'introduction</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Quiz basiques</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Suivi de progression simple</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>
              Plan actuel
            </Button>
          </CardFooter>
        </Card>

        {/* Pro Plan */}
        <Card className="flex flex-col border-primary shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-bl-lg">
            POPULAIRE
          </div>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-yellow-500" />
              Pro
            </CardTitle>
            <CardDescription>Pour devenir un expert certifié.</CardDescription>
            <div className="mt-4 text-4xl font-bold">9.99€ <span className="text-lg font-normal text-muted-foreground">/mois</span></div>
          </CardHeader>
          <CardContent className="flex-1">
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>Accès illimité à tous les cours</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>Laboratoires pratiques (Labs)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>Certificats de réussite vérifiés</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>Support prioritaire</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>Mode hors-ligne (Mobile)</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <UpgradeButton />
          </CardFooter>
        </Card>
      </div>

      <div className="mt-12 text-center">
        <h3 className="text-lg font-semibold mb-4">Questions fréquentes</h3>
        <div className="grid md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
          <div>
            <h4 className="font-medium mb-2">Puis-je annuler à tout moment ?</h4>
            <p className="text-sm text-muted-foreground">Oui, l'abonnement est sans engagement. Vous pouvez l'arrêter quand vous voulez depuis votre espace facturation.</p>
          </div>
          <div>
            <h4 className="font-medium mb-2">Les certificats sont-ils reconnus ?</h4>
            <p className="text-sm text-muted-foreground">Nos certificats attestent de votre réussite aux examens et peuvent être ajoutés à votre profil LinkedIn.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
