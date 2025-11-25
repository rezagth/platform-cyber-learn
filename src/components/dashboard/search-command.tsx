"use client"

import * as React from "react"
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
  Search,
  BookOpen,
  FileText
} from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { searchContent } from "@/actions/search-actions"
import { useRouter } from "next/navigation"
import { useDebounce } from "@/lib/hooks/use-debounce" // I'll need to create this hook or implement debounce manually

export function SearchCommand() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState<{
    courses: { id: string; title: string; slug: string }[]
    lessons: { id: string; title: string; courseSlug: string; chapterTitle: string }[]
  }>({ courses: [], lessons: [] })
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  React.useEffect(() => {
    const search = async () => {
      if (query.length >= 2) {
        const data = await searchContent(query)
        setResults(data)
      } else {
        setResults({ courses: [], lessons: [] })
      }
    }
    
    const timeoutId = setTimeout(search, 300)
    return () => clearTimeout(timeoutId)
  }, [query])

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false)
    command()
  }, [])

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-9 p-0 xl:h-10 xl:w-60 xl:justify-start xl:px-3 xl:py-2"
        onClick={() => setOpen(true)}
      >
        <Search className="h-4 w-4 xl:mr-2" />
        <span className="hidden xl:inline-flex">Rechercher...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 xl:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Rechercher un cours, une leçon..." value={query} onValueChange={setQuery} />
        <CommandList>
          <CommandEmpty>Aucun résultat trouvé.</CommandEmpty>
          
          {results.courses.length > 0 && (
            <CommandGroup heading="Cours">
              {results.courses.map((course) => (
                <CommandItem
                  key={course.id}
                  onSelect={() => runCommand(() => router.push(`/dashboard/courses/${course.slug}`))}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  <span>{course.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {results.lessons.length > 0 && (
            <CommandGroup heading="Leçons">
              {results.lessons.map((lesson) => (
                <CommandItem
                  key={lesson.id}
                  onSelect={() => runCommand(() => router.push(`/dashboard/courses/${lesson.courseSlug}`))}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>{lesson.title}</span>
                  <span className="ml-2 text-xs text-muted-foreground">in {lesson.chapterTitle}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          <CommandSeparator />
          <CommandGroup heading="Navigation">
            <CommandItem onSelect={() => runCommand(() => router.push("/dashboard"))}>
              <Calculator className="mr-2 h-4 w-4" />
              <span>Tableau de bord</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/profile"))}>
              <User className="mr-2 h-4 w-4" />
              <span>Profil</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/settings"))}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Paramètres</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
