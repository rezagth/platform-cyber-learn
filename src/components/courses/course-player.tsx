'use client'

import { useState } from "react"
import { Course, Chapter, Lesson, Quiz, Question, Option, UserProgress, Comment } from "@prisma/client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { CheckCircle, PlayCircle, Lock, ChevronRight, Trophy, RotateCcw, ArrowRight, Star } from "lucide-react"
import confetti from "canvas-confetti"
import { saveProgress } from "@/actions/course-actions"
import toast from "react-hot-toast"
import { motion, AnimatePresence } from "framer-motion"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import ReactMarkdown from "react-markdown"

import { VideoPlayer } from "@/components/courses/video-player"
import { LabEnvironment } from "@/components/courses/lab-environment"
import { PhishingSimulator } from "@/components/courses/phishing-simulator"
import { Video, Terminal as TerminalIcon, FileText, ShieldAlert } from "lucide-react"

import { CommentsSection } from "@/components/courses/comments-section"

type CourseWithContent = Course & {
  chapters: (Chapter & {
    lessons: (Lesson & {
      videoUrl: string | null
      labUrl: string | null
      comments: (Comment & {
        user: {
          id: string
          name: string | null
          image: string | null
        }
      })[]
      quiz: (Quiz & {
        questions: (Question & {
          options: Option[]
        })[]
      }) | null
    })[]
  })[]
}

interface CoursePlayerProps {
  course: CourseWithContent
  initialProgress: UserProgress[]
  userId: string
}

export default function CoursePlayer({ course, initialProgress, userId }: CoursePlayerProps) {
  const [activeLessonId, setActiveLessonId] = useState<string>(course.chapters[0]?.lessons[0]?.id)
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set(initialProgress.map(p => p.lessonId)))
  const [isSaving, setIsSaving] = useState(false)
  
  // Find active lesson data
  const activeChapter = course.chapters.find(c => c.lessons.some(l => l.id === activeLessonId))
  const activeLesson = activeChapter?.lessons.find(l => l.id === activeLessonId)

  // Find next lesson
  const allLessons = course.chapters.flatMap(c => c.lessons)
  const currentLessonIndex = allLessons.findIndex(l => l.id === activeLessonId)
  const nextLesson = allLessons[currentLessonIndex + 1]

  const handleLessonComplete = async (score: number) => {
    if (!activeLesson || isSaving) return

    setIsSaving(true)
    try {
      if (!completedLessons.has(activeLesson.id)) {
        const result = await saveProgress(userId, activeLesson.id, score)
        
        if (result.success) {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff']
          })
          
          const xpEarned = activeLesson.xpReward + (activeLesson.quiz && score >= activeLesson.quiz.minScore ? activeLesson.quiz.xpReward : 0)
          toast.success(`Leçon terminée ! +${xpEarned} XP`, {
            icon: '🎉',
            style: {
              borderRadius: '10px',
              background: '#333',
              color: '#fff',
            },
          })
          
          setCompletedLessons(prev => new Set(prev).add(activeLesson.id))
        } else {
          toast.error("Erreur lors de la sauvegarde")
        }
      }
    } catch (error) {
      toast.error("Une erreur est survenue")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <div className="w-80 bg-muted/30 border-r overflow-y-auto hidden md:block">
        <div className="p-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
          <h2 className="font-bold text-lg leading-tight">{course.title}</h2>
          <div className="mt-2 flex items-center text-xs text-muted-foreground">
            <Progress value={(completedLessons.size / allLessons.length) * 100} className="h-2 w-full mr-2" />
            <span>{Math.round((completedLessons.size / allLessons.length) * 100)}%</span>
          </div>
        </div>
        <div className="p-2 space-y-6">
          {course.chapters.map((chapter, index) => (
            <div key={chapter.id}>
              <h3 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center">
                <span className="bg-muted text-muted-foreground w-5 h-5 rounded-full flex items-center justify-center text-[10px] mr-2">
                  {index + 1}
                </span>
                {chapter.title}
              </h3>
              <div className="space-y-1">
                {chapter.lessons.map((lesson) => {
                  const isCompleted = completedLessons.has(lesson.id)
                  const isActive = activeLessonId === lesson.id
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={cn(
                        "w-full flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 group",
                        isActive 
                          ? "bg-primary/10 text-primary shadow-sm" 
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <div className={cn(
                        "mr-3 flex-shrink-0 transition-colors",
                        isCompleted ? "text-green-500" : isActive ? "text-primary" : "text-muted-foreground/50 group-hover:text-muted-foreground"
                      )}>
                        {isCompleted ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : lesson.type === 'VIDEO' ? (
                          <Video className="h-4 w-4" />
                        ) : lesson.type === 'LAB' ? (
                          <TerminalIcon className="h-4 w-4" />
                        ) : lesson.type === 'SIMULATION' ? (
                          <ShieldAlert className="h-4 w-4" />
                        ) : (
                          <FileText className="h-4 w-4" />
                        )}
                      </div>
                      <span className="truncate text-left flex-1">{lesson.title}</span>
                      {lesson.quiz && (
                        <Badge variant="secondary" className="ml-2 text-[10px] px-1 h-4">Quiz</Badge>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-background">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLessonId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-4xl mx-auto p-8 pb-20"
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline" className="text-muted-foreground">
                  {activeChapter?.title}
                </Badge>
                <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border-yellow-500/20">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  {activeLesson?.xpReward} XP
                </Badge>
              </div>
              <h1 className="text-4xl font-bold mb-6 tracking-tight">{activeLesson?.title}</h1>
              
              {activeLesson?.type === 'VIDEO' && activeLesson.videoUrl && (
                <div className="mb-8">
                  <VideoPlayer 
                    url={activeLesson.videoUrl} 
                    onComplete={() => handleLessonComplete(100)}
                  />
                </div>
              )}

              {activeLesson?.type === 'LAB' && (
                <div className="mb-8">
                  <LabEnvironment 
                    initialCommand={activeLesson.labUrl || ""}
                    onComplete={() => handleLessonComplete(100)}
                  />
                </div>
              )}

              {activeLesson?.type === 'SIMULATION' && (
                <div className="mb-8">
                  <PhishingSimulator 
                    onComplete={(score) => handleLessonComplete(score)}
                  />
                </div>
              )}

              <div className="prose prose-zinc dark:prose-invert max-w-none text-muted-foreground text-lg leading-relaxed">
                <ReactMarkdown>
                  {activeLesson?.content || ""}
                </ReactMarkdown>
              </div>
            </div>

            {activeLesson?.quiz ? (
              <QuizComponent 
                quiz={activeLesson.quiz} 
                onComplete={handleLessonComplete}
                isCompleted={completedLessons.has(activeLesson.id)}
                minScore={activeLesson.quiz.minScore}
              />
            ) : (
              <div className="mt-12 flex justify-end">
                 {!completedLessons.has(activeLesson?.id!) && (
                    <Button 
                      size="lg" 
                      onClick={() => handleLessonComplete(100)}
                      className="gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Marquer comme terminé
                    </Button>
                 )}
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-12 pt-8 border-t flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                {completedLessons.has(activeLesson?.id!) && (
                  <span className="flex items-center text-green-500 font-medium">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Leçon complétée
                  </span>
                )}
              </div>
              
              {nextLesson && completedLessons.has(activeLesson?.id!) && (
                <Button 
                  onClick={() => setActiveLessonId(nextLesson.id)}
                  className="gap-2 group"
                >
                  Leçon suivante
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              )}
            </div>

            {activeLesson && (
              <CommentsSection 
                lessonId={activeLesson.id} 
                comments={activeLesson.comments || []} 
                currentUserId={userId}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function QuizComponent({ 
  quiz, 
  onComplete, 
  isCompleted,
  minScore = 70
}: { 
  quiz: any, 
  onComplete: (score: number) => void, 
  isCompleted: boolean,
  minScore?: number
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  const handleSubmit = () => {
    let correctCount = 0
    quiz.questions.forEach((q: any) => {
      const selectedOptionId = answers[q.id]
      const correctOption = q.options.find((o: any) => o.isCorrect)
      if (selectedOptionId === correctOption.id) {
        correctCount++
      }
    })
    
    const finalScore = Math.round((correctCount / quiz.questions.length) * 100)
    setScore(finalScore)
    setSubmitted(true)
    
    if (finalScore >= minScore) {
      onComplete(finalScore)
    }
  }

  const handleRetry = () => {
    setAnswers({})
    setSubmitted(false)
    setScore(0)
    setCurrentQuestionIndex(0)
  }

  const progress = ((Object.keys(answers).length) / quiz.questions.length) * 100

  return (
    <Card className="border-2 border-muted mt-12 overflow-hidden">
      <CardHeader className="bg-muted/30 border-b">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center text-xl">
              <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
              Quiz de validation
            </CardTitle>
            <CardDescription>
              Score minimum requis : {minScore}% • +{quiz.xpReward} XP Bonus
            </CardDescription>
          </div>
          {submitted && (
            <Badge variant={score >= minScore ? "default" : "destructive"} className="text-lg px-4 py-1">
              {score}%
            </Badge>
          )}
        </div>
        {!submitted && (
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-6 space-y-8">
        {quiz.questions.map((q: any, idx: number) => (
          <div key={q.id} className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-muted text-xs font-bold">
                {idx + 1}
              </span>
              <p className="font-medium text-lg leading-snug">{q.text}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-9">
              {q.options.map((option: any) => {
                const isSelected = answers[q.id] === option.id
                const isCorrect = option.isCorrect
                
                let variant = "outline"
                let className = "justify-start h-auto py-3 px-4 text-left whitespace-normal hover:bg-muted/50"
                
                if (submitted) {
                  if (isCorrect) {
                    className += " bg-green-500/10 border-green-500 text-green-700 dark:text-green-400 hover:bg-green-500/20"
                  } else if (isSelected && !isCorrect) {
                    className += " bg-red-500/10 border-red-500 text-red-700 dark:text-red-400 hover:bg-red-500/20"
                  } else {
                    className += " opacity-50"
                  }
                } else if (isSelected) {
                  className += " border-primary bg-primary/5 ring-1 ring-primary"
                }

                return (
                  <Button
                    key={option.id}
                    variant="outline"
                    className={className}
                    onClick={() => !submitted && setAnswers(prev => ({ ...prev, [q.id]: option.id }))}
                    disabled={submitted}
                  >
                    <div className="flex items-center w-full">
                      <div className={cn(
                        "w-4 h-4 rounded-full border mr-3 flex items-center justify-center transition-colors",
                        isSelected ? "border-primary bg-primary" : "border-muted-foreground"
                      )}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-background" />}
                      </div>
                      <span className="flex-1">{option.text}</span>
                      {submitted && isCorrect && <CheckCircle className="w-4 h-4 text-green-500 ml-2" />}
                    </div>
                  </Button>
                )
              })}
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter className="bg-muted/30 border-t p-6">
        {!submitted ? (
          <Button 
            onClick={handleSubmit} 
            className="w-full md:w-auto md:ml-auto gap-2"
            size="lg"
            disabled={Object.keys(answers).length !== quiz.questions.length}
          >
            Valider mes réponses
            <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              {score >= minScore ? (
                <div className="space-y-1">
                  <p className="font-bold text-green-500 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Module validé !
                  </p>
                  <p className="text-sm text-muted-foreground">Vous avez gagné {quiz.xpReward} XP</p>
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="font-bold text-destructive flex items-center gap-2">
                    <RotateCcw className="w-5 h-5" />
                    Score insuffisant
                  </p>
                  <p className="text-sm text-muted-foreground">Il vous faut {minScore}% pour valider ce module.</p>
                </div>
              )}
            </div>
            
            {score < minScore && (
              <Button onClick={handleRetry} variant="outline" className="w-full md:w-auto gap-2">
                <RotateCcw className="w-4 h-4" />
                Réessayer
              </Button>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  )
}