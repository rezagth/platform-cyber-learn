import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy } from "lucide-react"

interface TeamLeaderboardProps {
  teams: {
    id: string
    name: string
    averageXp: number
    memberCount: number
  }[]
}

export function TeamLeaderboard({ teams }: TeamLeaderboardProps) {
  return (
    <div className="space-y-8">
      {teams.map((team, index) => (
        <div key={team.id} className="flex items-center">
          <div className="flex items-center justify-center w-8 font-bold text-muted-foreground">
            {index + 1 === 1 ? (
                <Trophy className="h-5 w-5 text-yellow-500" />
            ) : index + 1 === 2 ? (
                <Trophy className="h-5 w-5 text-gray-400" />
            ) : index + 1 === 3 ? (
                <Trophy className="h-5 w-5 text-amber-600" />
            ) : (
                <span>{index + 1}</span>
            )}
          </div>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{team.name}</p>
            <p className="text-sm text-muted-foreground">
              {team.memberCount} membres
            </p>
          </div>
          <div className="ml-auto font-medium">
            {Math.round(team.averageXp).toLocaleString()} XP
          </div>
        </div>
      ))}
      {teams.length === 0 && (
        <div className="text-center text-muted-foreground py-4">
            Aucune équipe classée.
        </div>
      )}
    </div>
  )
}
