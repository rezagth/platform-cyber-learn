import { CourseForm } from "@/components/admin/course-form"

export default function NewCoursePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Nouveau Cours</h1>
        <p className="text-muted-foreground">Ajouter un nouveau module de formation</p>
      </div>
      
      <CourseForm />
    </div>
  )
}
