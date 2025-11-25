import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bookmark, PlayCircle } from "lucide-react"
import Link from "next/link"

export default function FavoritesPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mes Favoris</h1>
        <p className="text-muted-foreground">
          Accédez rapidement aux cours que vous avez sauvegardés pour plus tard.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Example Favorite Item */}
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex justify-between items-start">
              <Badge>Débutant</Badge>
              <Button variant="ghost" size="icon" className="text-yellow-500 hover:text-yellow-600">
                <Bookmark className="h-5 w-5 fill-current" />
              </Button>
            </div>
            <CardTitle className="mt-4">Wi-Fi public et réseaux sécurisés</CardTitle>
            <CardDescription>
              Apprenez à naviguer en toute sécurité, même au café du coin.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="text-sm text-muted-foreground">
              <p>Durée : 15 min</p>
              <p>XP : 300</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" asChild>
              <Link href="/dashboard/courses/wifi-securite">
                <PlayCircle className="mr-2 h-4 w-4" />
                Commencer
              </Link>
            </Button>
          </CardFooter>
        </Card>

        {/* Empty State Placeholder if needed */}
        {/* 
        <div className="col-span-full flex flex-col items-center justify-center py-12 text-center border-2 border-dashed rounded-lg">
          <Bookmark className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium">Aucun favori pour le moment</h3>
          <p className="text-muted-foreground mb-4">Explorez le catalogue pour ajouter des cours.</p>
          <Button variant="outline" asChild>
            <Link href="/dashboard/courses">Voir le catalogue</Link>
          </Button>
        </div> 
        */}
      </div>
    </div>
  )
}
