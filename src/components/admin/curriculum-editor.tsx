"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, GripVertical, FileText } from "lucide-react"
import { createChapter, createLesson } from "@/actions/admin-actions"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface Lesson {
  id: string
  title: string
  position: number
}

interface Chapter {
  id: string
  title: string
  position: number
  lessons: Lesson[]
}

interface CurriculumEditorProps {
  courseId: string
  chapters: Chapter[]
}

export function CurriculumEditor({ courseId, chapters }: CurriculumEditorProps) {
  const router = useRouter()
  const [isAddingChapter, setIsAddingChapter] = useState(false)
  const [newChapterTitle, setNewChapterTitle] = useState("")
  const [addingLessonTo, setAddingLessonTo] = useState<string | null>(null)
  const [newLessonTitle, setNewLessonTitle] = useState("")

  const handleAddChapter = async () => {
    if (!newChapterTitle.trim()) return
    const result = await createChapter(courseId, newChapterTitle)
    if (result.success) {
      toast.success("Chapitre ajouté")
      setNewChapterTitle("")
      setIsAddingChapter(false)
      router.refresh()
    } else {
      toast.error("Erreur")
    }
  }

  const handleAddLesson = async (chapterId: string) => {
    if (!newLessonTitle.trim()) return
    const result = await createLesson(chapterId, newLessonTitle, courseId)
    if (result.success) {
      toast.success("Leçon ajoutée")
      setNewLessonTitle("")
      setAddingLessonTo(null)
      router.refresh()
    } else {
      toast.error("Erreur")
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Programme du cours</h2>
        <Button onClick={() => setIsAddingChapter(true)} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un chapitre
        </Button>
      </div>

      {isAddingChapter && (
        <div className="flex gap-2 items-center p-4 border rounded-lg bg-muted/50">
          <Input 
            placeholder="Titre du chapitre" 
            value={newChapterTitle}
            onChange={(e) => setNewChapterTitle(e.target.value)}
            autoFocus
          />
          <Button onClick={handleAddChapter} size="sm">Ajouter</Button>
          <Button onClick={() => setIsAddingChapter(false)} variant="ghost" size="sm">Annuler</Button>
        </div>
      )}

      <Accordion type="multiple" className="w-full space-y-4">
        {chapters.map((chapter) => (
          <AccordionItem key={chapter.id} value={chapter.id} className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <GripVertical className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{chapter.title}</span>
                <span className="text-xs text-muted-foreground ml-2">({chapter.lessons.length} leçons)</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-4 space-y-2">
              {chapter.lessons.map((lesson) => (
                <div key={lesson.id} className="flex items-center gap-2 p-2 rounded-md border bg-card ml-6">
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <FileText className="h-4 w-4 text-blue-500" />
                  <span>{lesson.title}</span>
                  <Button variant="ghost" size="sm" className="ml-auto h-6 text-xs">Modifier</Button>
                </div>
              ))}
              
              {addingLessonTo === chapter.id ? (
                <div className="flex gap-2 items-center ml-6 mt-2">
                  <Input 
                    placeholder="Titre de la leçon" 
                    value={newLessonTitle}
                    onChange={(e) => setNewLessonTitle(e.target.value)}
                    autoFocus
                    className="h-8"
                  />
                  <Button onClick={() => handleAddLesson(chapter.id)} size="sm" className="h-8">Ajouter</Button>
                  <Button onClick={() => setAddingLessonTo(null)} variant="ghost" size="sm" className="h-8">Annuler</Button>
                </div>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="ml-6 mt-2 text-muted-foreground hover:text-primary"
                  onClick={() => setAddingLessonTo(chapter.id)}
                >
                  <Plus className="mr-2 h-3 w-3" />
                  Ajouter une leçon
                </Button>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
