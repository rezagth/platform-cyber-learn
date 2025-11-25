"use client"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { subDays, format, isSameDay } from "date-fns"
import { fr } from "date-fns/locale"

interface ActivityGraphProps {
  data: { createdAt: Date; amount: number }[]
}

export function ActivityGraph({ data }: ActivityGraphProps) {
  const today = new Date()
  const days = Array.from({ length: 365 }).map((_, i) => {
    const date = subDays(today, 364 - i)
    const activities = data.filter(d => isSameDay(new Date(d.createdAt), date))
    const totalXp = activities.reduce((acc, curr) => acc + curr.amount, 0)
    return { date, totalXp }
  })

  const getIntensity = (xp: number) => {
    if (xp === 0) return "bg-muted"
    if (xp < 50) return "bg-green-900"
    if (xp < 100) return "bg-green-700"
    if (xp < 200) return "bg-green-500"
    return "bg-green-300"
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex gap-1 min-w-max">
        {Array.from({ length: 53 }).map((_, weekIndex) => (
          <div key={weekIndex} className="grid grid-rows-7 gap-1">
            {Array.from({ length: 7 }).map((_, dayIndex) => {
              const dayOfYear = weekIndex * 7 + dayIndex
              if (dayOfYear >= days.length) return null
              const day = days[dayOfYear]
              
              return (
                <TooltipProvider key={day.date.toISOString()}>
                  <Tooltip>
                    <TooltipTrigger>
                      <div 
                        className={`w-3 h-3 rounded-sm ${getIntensity(day.totalXp)}`}
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">
                        {day.totalXp} XP le {format(day.date, "d MMMM yyyy", { locale: fr })}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
