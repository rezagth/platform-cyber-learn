"use client"

import { Button } from "@/components/ui/button"
import { joinOrganization } from "@/actions/org-actions"
import { toast } from "sonner"
import { LogIn, Loader2 } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface JoinOrgButtonProps {
  orgId: string
  orgName: string
}

export function JoinOrgButton({ orgId, orgName }: JoinOrgButtonProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleJoin() {
    setLoading(true)
    const result = await joinOrganization(orgId)
    setLoading(false)

    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success(`Vous avez rejoint ${orgName}`)
      router.push("/dashboard/org")
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={handleJoin} disabled={loading}>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogIn className="h-4 w-4 mr-2" />
      )}
      Rejoindre
    </Button>
  )
}
