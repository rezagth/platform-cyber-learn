"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Globe, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export default function SettingsPage() {
  const { setTheme } = useTheme()

  return (
    <div className="flex flex-col gap-6 p-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Paramètres Généraux</h1>
        <p className="text-muted-foreground">
          Personnalisez votre expérience sur la plateforme.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Langue et Région
          </CardTitle>
          <CardDescription>
            Choisissez la langue de l'interface et votre fuseau horaire.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="language">Langue</Label>
            <Select defaultValue="fr">
              <SelectTrigger id="language">
                <SelectValue>Sélectionner une langue</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="timezone">Fuseau horaire</Label>
            <Select defaultValue="europe-paris">
              <SelectTrigger id="timezone">
                <SelectValue>Sélectionner un fuseau horaire</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="europe-paris">Europe/Paris (UTC+01:00)</SelectItem>
                <SelectItem value="utc">UTC</SelectItem>
                <SelectItem value="america-ny">America/New_York (UTC-05:00)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="ml-6 dark:ml-0">Apparence</span>
          </CardTitle>
          <CardDescription>
            Choisissez le thème de l'interface.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="theme-mode">Mode Sombre</Label>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setTheme("light")}>Clair</Button>
              <Button variant="outline" size="sm" onClick={() => setTheme("dark")}>Sombre</Button>
              <Button variant="outline" size="sm" onClick={() => setTheme("system")}>Système</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Accessibilité</CardTitle>
          <CardDescription>
            Options pour améliorer la lisibilité.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="reduce-motion">Réduire les animations</Label>
            <Switch id="reduce-motion" />
          </div>
          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="high-contrast">Mode contraste élevé</Label>
            <Switch id="high-contrast" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
