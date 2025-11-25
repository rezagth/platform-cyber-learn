import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Lightbulb, Shield, Terminal } from "lucide-react"

export default function DocumentationPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
        <p className="text-muted-foreground">
          Tout ce que vous devez savoir pour utiliser la plateforme CyberPlatform.
        </p>
      </div>

      <Tabs defaultValue="intro" className="space-y-4">
        <TabsList>
          <TabsTrigger value="intro">Introduction</TabsTrigger>
          <TabsTrigger value="start">Guide de démarrage</TabsTrigger>
          <TabsTrigger value="tutorials">Tutoriels</TabsTrigger>
        </TabsList>
        
        <TabsContent value="intro" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Bienvenue sur CyberPlatform
              </CardTitle>
              <CardDescription>
                Votre plateforme d'apprentissage de la cybersécurité.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>
                CyberPlatform est conçue pour vous former aux enjeux de la sécurité informatique moderne.
                Que vous soyez débutant ou expert, nos cours interactifs vous permettront de monter en compétence.
              </p>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
                <div className="flex flex-col gap-2 p-4 border rounded-lg">
                  <BookOpen className="h-6 w-6 mb-2" />
                  <h3 className="font-semibold text-foreground">Cours Interactifs</h3>
                  <p>Apprenez par la pratique avec des quiz et des exercices concrets.</p>
                </div>
                <div className="flex flex-col gap-2 p-4 border rounded-lg">
                  <Terminal className="h-6 w-6 mb-2" />
                  <h3 className="font-semibold text-foreground">Mises en situation</h3>
                  <p>Confrontez-vous à des scénarios réels de cyberattaques.</p>
                </div>
                <div className="flex flex-col gap-2 p-4 border rounded-lg">
                  <Lightbulb className="h-6 w-6 mb-2" />
                  <h3 className="font-semibold text-foreground">Progression</h3>
                  <p>Gagnez de l'XP, des badges et suivez votre évolution.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="start" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Premiers pas</CardTitle>
              <CardDescription>
                Comment bien débuter votre formation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ol className="list-decimal list-inside space-y-4 text-sm text-muted-foreground">
                <li className="p-2 bg-muted/50 rounded-md">
                  <span className="font-semibold text-foreground">Complétez votre profil :</span> Ajoutez une photo et vos informations pour personnaliser votre expérience.
                </li>
                <li className="p-2 bg-muted/50 rounded-md">
                  <span className="font-semibold text-foreground">Choisissez un parcours :</span> Allez dans l'onglet "Formations" et sélectionnez un cours débutant comme "Mots de passe".
                </li>
                <li className="p-2 bg-muted/50 rounded-md">
                  <span className="font-semibold text-foreground">Validez les quiz :</span> Chaque leçon se termine par un quiz. Obtenez au moins 80% pour gagner de l'XP.
                </li>
                <li className="p-2 bg-muted/50 rounded-md">
                  <span className="font-semibold text-foreground">Maintenez votre série :</span> Connectez-vous chaque jour pour augmenter votre bonus de série.
                </li>
              </ol>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tutorials" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tutoriels Avancés</CardTitle>
              <CardDescription>
                Aller plus loin avec la plateforme.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Des guides vidéo et des articles détaillés seront bientôt disponibles ici.
              </p>
              <div className="grid gap-4">
                <div className="p-4 border rounded-lg bg-muted/20">
                  <h4 className="font-semibold mb-1">Comment sécuriser son compte ?</h4>
                  <p className="text-sm text-muted-foreground">Guide étape par étape pour activer le MFA.</p>
                </div>
                <div className="p-4 border rounded-lg bg-muted/20">
                  <h4 className="font-semibold mb-1">Comprendre le score XP</h4>
                  <p className="text-sm text-muted-foreground">Tout savoir sur le système de gamification.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
