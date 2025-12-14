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
import { ScrollArea } from "@/components/ui/scroll-area"
import { signPolicy } from "@/actions/policy-actions"
import { useState } from "react"
import { FileText, CheckCircle, Loader2 } from "lucide-react"
import { toast } from "sonner"
import ReactMarkdown from "react-markdown"

interface Policy {
  id: string
  title: string
  content: string
  version: string
}

export function SignPolicyDialog({ policy }: { policy: Policy }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function onSign() {
    setLoading(true)
    const result = await signPolicy(policy.id)
    setLoading(false)

    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success("Document signé avec succès")
      setOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={buttonVariants()}>
          <FileText className="mr-2 h-4 w-4" />
          Lire et Signer
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px] h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{policy.title}</DialogTitle>
          <DialogDescription>
            Version {policy.version}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-1 p-4 border rounded-md bg-muted/10">
            <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{policy.content}</ReactMarkdown>
            </div>
        </ScrollArea>
        <DialogFooter className="flex-col sm:flex-row gap-2 items-center border-t pt-4">
            <p className="text-xs text-muted-foreground text-center sm:text-left flex-1">
                En cliquant sur "Signer le document", je reconnais avoir lu et accepté les termes de cette politique.
            </p>
            <Button onClick={onSign} disabled={loading} className="w-full sm:w-auto">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              <CheckCircle className="mr-2 h-4 w-4" />
              Signer le document
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
