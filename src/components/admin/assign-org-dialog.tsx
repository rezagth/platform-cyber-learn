"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { assignUserToOrganization } from "@/actions/admin-actions"
import toast from "react-hot-toast"
import { Building2, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface AssignOrgDialogProps {
  userId: string
  currentOrgId?: string | null
  organizations: { id: string; name: string }[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AssignOrgDialog({ userId, currentOrgId, organizations, open, onOpenChange }: AssignOrgDialogProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const [selectedOrg, setSelectedOrg] = useState(currentOrgId || "none")

  async function onSubmit(formData: FormData) {
    setLoading(true)
    // Use selectedOrg state directly or get from formData if hidden input works
    const orgId = selectedOrg
    const result = await assignUserToOrganization(userId, orgId === "none" ? null : orgId)
    setLoading(false)

    if (result.success) {
      toast.success("Organisation mise à jour")
      onOpenChange(false)
      router.refresh()
    } else {
      toast.error(result.error || "Erreur lors de la mise à jour")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Assigner une organisation</DialogTitle>
          <DialogDescription>
            Sélectionnez l'organisation à laquelle cet utilisateur doit appartenir.
          </DialogDescription>
        </DialogHeader>
        <form action={onSubmit}>
          <div className="grid gap-4 py-4">
            <input type="hidden" name="orgId" value={selectedOrg} />
            <Select value={selectedOrg} onValueChange={setSelectedOrg}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Aucune (Indépendant)</SelectItem>
                {organizations.map((org) => (
                  <SelectItem key={org.id} value={org.id}>
                    {org.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Enregistrer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
