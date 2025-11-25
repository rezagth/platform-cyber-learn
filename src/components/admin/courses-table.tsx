"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Pencil, Trash, Eye, EyeOff, BookOpen } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { toggleCoursePublish, deleteCourse } from "@/actions/admin-actions"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Course {
  id: string
  title: string
  slug: string
  published: boolean
  isPro: boolean
  price: number
  category: string
  _count: {
    chapters: number
  }
}

export function CoursesTable({ courses }: { courses: Course[] }) {
  const router = useRouter()

  const handlePublishToggle = async (courseId: string, currentState: boolean) => {
    const result = await toggleCoursePublish(courseId, !currentState)
    if (result.success) {
      toast.success(currentState ? "Cours dépublié" : "Cours publié")
      router.refresh()
    } else {
      toast.error("Erreur lors de la mise à jour")
    }
  }

  const handleDelete = async (courseId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce cours ? Cette action est irréversible.")) return
    
    const result = await deleteCourse(courseId)
    if (result.success) {
      toast.success("Cours supprimé")
      router.refresh()
    } else {
      toast.error("Erreur lors de la suppression")
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">Titre</TableHead>
            <TableHead>Catégorie</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Accès</TableHead>
            <TableHead>Chapitres</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course) => (
            <TableRow key={course.id}>
              <TableCell className="font-medium">
                <div className="flex flex-col">
                  <span>{course.title}</span>
                  <span className="text-xs text-muted-foreground">/{course.slug}</span>
                </div>
              </TableCell>
              <TableCell>{course.category}</TableCell>
              <TableCell>
                <Badge variant={course.published ? "default" : "secondary"}>
                  {course.published ? "Publié" : "Brouillon"}
                </Badge>
              </TableCell>
              <TableCell>
                {course.isPro ? (
                  <Badge variant="outline" className="border-primary text-primary">PRO</Badge>
                ) : (
                  <Badge variant="outline">Gratuit</Badge>
                )}
              </TableCell>
              <TableCell>{course._count.chapters}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/courses/${course.id}/curriculum`}>
                        <BookOpen className="mr-2 h-4 w-4" />
                        Programme
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/courses/${course.id}/edit`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Modifier
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/dashboard/courses/${course.slug}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        Voir
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handlePublishToggle(course.id, course.published)}>
                      {course.published ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                      {course.published ? "Dépublier" : "Publier"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(course.id)}>
                      <Trash className="mr-2 h-4 w-4" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
