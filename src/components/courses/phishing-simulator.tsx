"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Mail, ShieldCheck, Trash2, Flag, ExternalLink } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface Email {
  id: string
  sender: string
  subject: string
  content: string
  isPhishing: boolean
  explanation: string
}

const MOCK_EMAILS: Email[] = [
  {
    id: "1",
    sender: "support@micros0ft-security.com",
    subject: "URGENT: Votre compte va être suspendu",
    content: "Cher utilisateur,\n\nNous avons détecté une activité suspecte sur votre compte. Veuillez cliquer sur le lien ci-dessous pour vérifier votre identité sous 24h sinon votre compte sera bloqué.\n\n[Vérifier mon compte maintenant]",
    isPhishing: true,
    explanation: "L'adresse de l'expéditeur contient une faute ('micros0ft' avec un zéro). L'urgence et la menace de suspension sont des techniques classiques d'ingénierie sociale."
  },
  {
    id: "2",
    sender: "rh@votre-entreprise.com",
    subject: "Mise à jour de la politique de congés",
    content: "Bonjour à tous,\n\nVeuillez trouver ci-joint la nouvelle politique de congés pour 2025. Merci de la lire avant la fin de la semaine.\n\nCordialement,\nL'équipe RH",
    isPhishing: false,
    explanation: "Cet email provient d'une adresse interne légitime et le ton est informatif sans créer d'urgence artificielle."
  },
  {
    id: "3",
    sender: "service-client@amazon-orders.net",
    subject: "Votre commande #45892 a été expédiée",
    content: "Votre commande d'un iPhone 15 Pro Max a été expédiée. Si vous n'avez pas passé cette commande, annulez-la immédiatement ici : [Annuler la commande]",
    isPhishing: true,
    explanation: "Le domaine 'amazon-orders.net' n'est pas le domaine officiel d'Amazon. L'email joue sur la peur d'un achat frauduleux pour vous faire cliquer."
  }
]

export function PhishingSimulator({ onComplete }: { onComplete: (score: number) => void }) {
  const [emails, setEmails] = useState(MOCK_EMAILS)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [lastActionCorrect, setLastActionCorrect] = useState(false)
  const [completed, setCompleted] = useState(false)

  const currentEmail = emails[currentIndex]

  const handleAction = (action: 'report' | 'keep') => {
    const isCorrect = (action === 'report' && currentEmail.isPhishing) || (action === 'keep' && !currentEmail.isPhishing)
    
    setLastActionCorrect(isCorrect)
    if (isCorrect) setScore(s => s + 1)
    setShowFeedback(true)
  }

  const nextEmail = () => {
    setShowFeedback(false)
    if (currentIndex < emails.length - 1) {
      setCurrentIndex(i => i + 1)
    } else {
      setCompleted(true)
      onComplete(Math.round(((score + (lastActionCorrect ? 1 : 0)) / emails.length) * 100))
    }
  }

  if (completed) {
    return (
      <Card className="w-full max-w-2xl mx-auto text-center">
        <CardHeader>
          <CardTitle>Simulation Terminée !</CardTitle>
          <CardDescription>Voici votre résultat</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-6xl font-bold text-primary">
            {Math.round((score / emails.length) * 100)}%
          </div>
          <p className="text-muted-foreground">
            Vous avez identifié correctement {score} emails sur {emails.length}.
          </p>
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={() => window.location.reload()}>Recommencer</Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Boîte de réception simulée</h2>
        <div className="text-sm text-muted-foreground">
          Email {currentIndex + 1} / {emails.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Email List (Sidebar) */}
        <Card className="md:col-span-1 hidden md:block">
          <CardContent className="p-0">
            {emails.map((email, idx) => (
              <div 
                key={email.id}
                className={cn(
                  "p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors",
                  idx === currentIndex ? "bg-muted border-l-4 border-l-primary" : "opacity-50"
                )}
              >
                <div className="font-semibold truncate">{email.sender}</div>
                <div className="text-sm truncate">{email.subject}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Email Content */}
        <Card className="md:col-span-2 flex flex-col">
          <CardHeader className="border-b bg-muted/10 pb-4">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">{currentEmail.subject}</CardTitle>
                <CardDescription className="mt-1">
                  De: <span className="font-medium text-foreground">{currentEmail.sender}</span>
                </CardDescription>
              </div>
              <div className="text-xs text-muted-foreground">Aujourd'hui, 10:42</div>
            </div>
          </CardHeader>
          
          <CardContent className="flex-1 p-6 whitespace-pre-wrap font-sans text-sm leading-relaxed">
            {currentEmail.content}
          </CardContent>

          <CardFooter className="border-t bg-muted/10 p-4 flex justify-between items-center gap-4">
            {!showFeedback ? (
              <>
                <Button 
                  variant="destructive" 
                  className="flex-1"
                  onClick={() => handleAction('report')}
                >
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Signaler comme Phishing
                </Button>
                <Button 
                  variant="secondary" 
                  className="flex-1"
                  onClick={() => handleAction('keep')}
                >
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Légitime
                </Button>
              </>
            ) : (
              <div className="w-full space-y-4">
                <div className={cn(
                  "p-4 rounded-lg flex items-start gap-3",
                  lastActionCorrect ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200" : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200"
                )}>
                  {lastActionCorrect ? <ShieldCheck className="h-5 w-5 mt-0.5" /> : <AlertTriangle className="h-5 w-5 mt-0.5" />}
                  <div>
                    <div className="font-bold mb-1">
                      {lastActionCorrect ? "Bien joué !" : "Attention !"}
                    </div>
                    <div className="text-sm">
                      {currentEmail.explanation}
                    </div>
                  </div>
                </div>
                <Button className="w-full" onClick={nextEmail}>
                  Email Suivant
                </Button>
              </div>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
