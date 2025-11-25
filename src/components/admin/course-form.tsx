"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { createCourse, updateCourse } from "@/actions/admin-actions" // Need to create updateCourse
import { useState } from "react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import { Loader2 } from "lucide-react"

interface CourseFormProps {
  initialData?: {
    id: string
    title: string
    slug: string
    description: string | null
    price: number
    isPro: boolean
  }
}

export function CourseForm({ initialData }: CourseFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      title: formData.get("title") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string,
      price: parseFloat(formData.get("price") as string) || 0,
      isPro: formData.get("isPro") === "on"
    }

    try {
      let result
      if (initialData) {
        result = await updateCourse(initialData.id, data)
      } else {
        result = await createCourse(data)
      }

      if (result.success) {
        toast.success(initialData ? "Cours mis à jour" : "Cours créé avec succès")
        router.push("/admin/courses")
        router.refresh()
      } else {
        toast.error("Erreur lors de l'opération")
      }
    } catch (error) {
      toast.error("Une erreur est survenue")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <div className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="title">Titre du cours</Label>
          <Input 
            id="title" 
            name="title" 
            required 
            placeholder="Ex: Introduction au Pentesting" 
            defaultValue={initialData?.title}
          />
        </div>
        
        <div className="grid gap-2">
          <Label htmlFor="slug">Slug URL</Label>
          <Input 
            id="slug" 
            name="slug" 
            required 
            placeholder="ex: intro-pentesting" 
            defaultValue={initialData?.slug}
          />
          <p className="text-xs text-muted-foreground">L'identifiant unique dans l'URL.</p>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="description">Description</Label>
          <Textarea 
            id="description" 
            name="description" 
            placeholder="Une brève description du contenu..." 
            defaultValue={initialData?.description || ""}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="price">Prix (€)</Label>
            <Input 
              id="price" 
              name="price" 
              type="number" 
              min="0" 
              step="0.01" 
              defaultValue={initialData?.price || 0} 
            />
          </div>
          
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label className="text-base">Contenu Pro</Label>
              <p className="text-xs text-muted-foreground">Réservé aux abonnés payants</p>
            </div>
            <Switch name="isPro" defaultChecked={initialData?.isPro} />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Annuler
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {initialData ? "Mettre à jour" : "Créer le cours"}
        </Button>
      </div>
    </form>
  )
}
