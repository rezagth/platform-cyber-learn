"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star } from "lucide-react"
import { useState } from "react"
import toast from "react-hot-toast"
import { cn } from "@/lib/utils"

export default function FeedbackPage() {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) {
      toast.error("Veuillez sélectionner une note")
      return
    }
    
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast.success("Merci pour votre retour !")
    setIsSubmitting(false)
    setRating(0)
    // Reset form logic here
  }

  return (
    <div className="flex flex-col gap-6 p-6 max-w-2xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Votre avis compte</h1>
        <p className="text-muted-foreground">
          Aidez-nous à améliorer CyberPlatform en partageant votre expérience.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Donnez votre avis</CardTitle>
          <CardDescription>
            Qu'avez-vous pensé de votre expérience d'apprentissage ?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label>Note globale</Label>
              <div className="flex justify-center gap-2 py-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="focus:outline-none transition-transform hover:scale-110"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    <Star
                      className={cn(
                        "w-10 h-10 transition-colors",
                        (hoverRating || rating) >= star
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground/30"
                      )}
                    />
                  </button>
                ))}
              </div>
              <div className="text-center text-sm text-muted-foreground h-5">
                {rating === 1 && "À améliorer"}
                {rating === 2 && "Passable"}
                {rating === 3 && "Bien"}
                {rating === 4 && "Très bien"}
                {rating === 5 && "Excellent !"}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="category">De quoi voulez-vous parler ?</Label>
              <select 
                id="category" 
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                <option>Qualité des cours</option>
                <option>Expérience utilisateur (UX/UI)</option>
                <option>Suggestion de fonctionnalité</option>
                <option>Signaler un bug</option>
                <option>Autre</option>
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="feedback">Votre commentaire</Label>
              <Textarea 
                id="feedback" 
                placeholder="Dites-nous ce que vous avez aimé ou ce que nous pourrions améliorer..." 
                className="min-h-[150px]"
              />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Envoi en cours..." : "Envoyer mon avis"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
