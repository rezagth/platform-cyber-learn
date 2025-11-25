import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Clock, XCircle } from "lucide-react"

export default function HistoryPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Historique d'apprentissage</h1>
        <p className="text-muted-foreground">
          Retrouvez toutes vos activités, quiz et modules terminés.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Modules terminés</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 ce mois-ci</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Temps total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4h 30m</div>
            <p className="text-xs text-muted-foreground">Moyenne de 15m / jour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Score moyen</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">+5% vs mois dernier</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activités récentes</CardTitle>
          <CardDescription>Vos dernières interactions avec la plateforme.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Module</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Mots de passe et gestion sécurisée</TableCell>
                <TableCell><Badge variant="outline">Cours</Badge></TableCell>
                <TableCell>Aujourd'hui, 10:30</TableCell>
                <TableCell>100%</TableCell>
                <TableCell>
                  <div className="flex items-center text-green-500">
                    <CheckCircle className="mr-2 h-4 w-4" /> Complété
                  </div>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Phishing : Détection avancée</TableCell>
                <TableCell><Badge variant="outline">Quiz</Badge></TableCell>
                <TableCell>Hier, 14:15</TableCell>
                <TableCell>60%</TableCell>
                <TableCell>
                  <div className="flex items-center text-red-500">
                    <XCircle className="mr-2 h-4 w-4" /> Échoué
                  </div>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Sécurité mobile</TableCell>
                <TableCell><Badge variant="outline">Cours</Badge></TableCell>
                <TableCell>21 Nov 2025</TableCell>
                <TableCell>-</TableCell>
                <TableCell>
                  <div className="flex items-center text-yellow-500">
                    <Clock className="mr-2 h-4 w-4" /> En cours
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
