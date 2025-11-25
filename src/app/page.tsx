import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Zap } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <header className="px-6 h-16 flex items-center border-b border-slate-800">
        <div className="flex items-center gap-2 font-bold text-xl text-cyan-400">
          <Shield className="h-6 w-6" />
          CyberLearn
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-cyan-400 transition-colors" href="/login">
            Connexion
          </Link>
          <Link className="text-sm font-medium hover:text-cyan-400 transition-colors" href="/register">
            Inscription
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex flex-col items-center text-center px-4">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600">
              Maîtrisez la Cybersécurité
            </h1>
            <p className="mx-auto max-w-[700px] text-slate-400 md:text-xl">
              Une plateforme immersive et gamifiée pour apprendre à protéger votre vie numérique.
              Relevez des défis, gagnez des badges et devenez un expert.
            </p>
          </div>
          <div className="space-x-4 mt-8">
            <Link href="/register">
              <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-white px-8">
                Commencer la formation
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                Se connecter
              </Button>
            </Link>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-900">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-slate-950 border-slate-800">
                <CardHeader className="flex flex-col items-center space-y-4 pb-2">
                  <div className="p-4 bg-slate-800 rounded-full">
                    <Lock className="h-10 w-10 text-cyan-400" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-100">Sécurité Avancée</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-slate-400">
                  Apprenez les meilleures pratiques pour sécuriser vos mots de passe, vos appareils et vos données.
                </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="flex flex-col items-center space-y-4 pb-2">
                  <div className="p-4 bg-slate-800 rounded-full">
                    <Zap className="h-10 w-10 text-yellow-400" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-100">Gamification Fun</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-slate-400">
                  Gagnez de l'XP, débloquez des badges et montez en niveau à chaque leçon terminée.
                </CardContent>
              </Card>
              <Card className="bg-slate-950 border-slate-800">
                <CardHeader className="flex flex-col items-center space-y-4 pb-2">
                  <div className="p-4 bg-slate-800 rounded-full">
                    <Shield className="h-10 w-10 text-purple-400" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-100">100% Pratique</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-slate-400">
                  Des mises en situation réelles et des quiz interactifs pour valider vos acquis.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-slate-800">
        <p className="text-xs text-slate-500">© 2025 CyberLearn. Tous droits réservés.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4 text-slate-500" href="#">
            Conditions d'utilisation
          </Link>
          <Link className="text-xs hover:underline underline-offset-4 text-slate-500" href="#">
            Confidentialité
          </Link>
        </nav>
      </footer>
    </div>
  )
}
