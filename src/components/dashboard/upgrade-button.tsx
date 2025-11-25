"use client"

import { Button } from "@/components/ui/button"
import { createCheckoutSession } from "@/actions/stripe-actions"
import { Zap, Loader2 } from "lucide-react"
import { useState } from "react"
import toast from "react-hot-toast"

export function UpgradeButton() {
  const [isLoading, setIsLoading] = useState(false)

  const handleUpgrade = async () => {
    setIsLoading(true)
    try {
      const result = await createCheckoutSession()
      if (result && typeof result === 'object' && 'error' in result) {
        toast.error(result.error)
      }
    } catch (error) {
      toast.error("Une erreur est survenue")
    } finally {
      // If we redirect, this might not run, which is fine.
      setIsLoading(false)
    }
  }

  return (
    <Button 
      onClick={handleUpgrade} 
      disabled={isLoading}
      className="w-full gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 border-0"
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
      Devenir Pro
    </Button>
  )
}
