"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { addComment, deleteComment } from "@/actions/comment-actions"
import { Loader2, Trash2, MessageSquare } from "lucide-react"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"

interface Comment {
  id: string
  content: string
  createdAt: Date
  user: {
    id: string
    name: string | null
    image: string | null
  }
}

interface CommentsSectionProps {
  lessonId: string
  comments: Comment[]
  currentUserId: string
}

export function CommentsSection({ lessonId, comments: initialComments, currentUserId }: CommentsSectionProps) {
  const [comments, setComments] = useState(initialComments)
  const [newComment, setNewComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setIsSubmitting(true)
    try {
      const result = await addComment(lessonId, newComment)
      if (result.success) {
        setNewComment("")
        toast.success("Commentaire ajouté")
        router.refresh() // Refresh to get the new comment with server data
      } else {
        toast.error(result.error || "Erreur")
      }
    } catch (error) {
      toast.error("Erreur lors de l'envoi")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (commentId: string) => {
    if (!confirm("Supprimer ce commentaire ?")) return

    try {
      const result = await deleteComment(commentId)
      if (result.success) {
        setComments(comments.filter(c => c.id !== commentId))
        toast.success("Commentaire supprimé")
        router.refresh()
      } else {
        toast.error(result.error || "Erreur")
      }
    } catch (error) {
      toast.error("Erreur lors de la suppression")
    }
  }

  return (
    <div className="mt-12 border-t pt-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <MessageSquare className="h-5 w-5" />
        Discussion ({comments.length})
      </h3>

      <form onSubmit={handleSubmit} className="mb-8 flex gap-4">
        <Avatar>
          <AvatarFallback>ME</AvatarFallback>
        </Avatar>
        <div className="flex-1 gap-2 flex flex-col">
          <Textarea
            placeholder="Poser une question ou partager une astuce..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[100px]"
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={isSubmitting || !newComment.trim()}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Publier
            </Button>
          </div>
        </div>
      </form>

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <Avatar>
              <AvatarImage src={comment.user.image || ""} />
              <AvatarFallback>{comment.user.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{comment.user.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true, locale: fr })}
                  </span>
                </div>
                {currentUserId === comment.user.id && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(comment.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{comment.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
