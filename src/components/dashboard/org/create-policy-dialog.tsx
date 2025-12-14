"use client"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPolicy } from "@/actions/policy-actions"
import { useState } from "react"
import { Plus, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function CreatePolicyDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function onSubmit(formData: FormData) {
    setLoading(true)
    const result = await createPolicy(formData)
    setLoading(false)

    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success("Politique créée")
      setOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={buttonVariants()}>
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle Politique
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Créer une politique de sécurité</DialogTitle>
          <DialogDescription>
            Définissez une nouvelle règle ou charte que vos collaborateurs devront signer.
          </DialogDescription>
        </DialogHeader>
        <form action={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Titre</Label>
              <Input
                id="title"
                name="title"
                placeholder="Ex: Charte Informatique 2025"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="content">Contenu (Markdown supporté)</Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Détails de la politique..."
                className="min-h-[200px]"
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Créer la politique
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
