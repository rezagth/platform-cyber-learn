"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useState } from "react"
import toast from "react-hot-toast"

export default function NotificationsPage() {
  const [settings, setSettings] = useState({
    emailMarketing: false,
    emailSecurity: true,
    emailCourse: true,
    pushNewCourse: true,
    pushStreak: true,
  })

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
    toast.success("Préférences mises à jour")
  }

  return (
    <div className="flex flex-col gap-6 p-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <p className="text-muted-foreground">
          Choisissez comment et quand vous souhaitez être contacté.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Notifications Email</CardTitle>
          <CardDescription>Gérez les emails que vous recevez.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label className="text-base">Mises à jour des cours</Label>
              <p className="text-sm text-muted-foreground">
                Recevez un email quand un nouveau cours est disponible ou mis à jour.
              </p>
            </div>
            <Switch 
              checked={settings.emailCourse}
              onCheckedChange={() => handleToggle('emailCourse')}
            />
          </div>
          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label className="text-base">Sécurité du compte</Label>
              <p className="text-sm text-muted-foreground">
                Alertes de connexion suspecte et changements de mot de passe.
              </p>
            </div>
            <Switch 
              checked={settings.emailSecurity}
              disabled
            />
          </div>
          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label className="text-base">Marketing et Offres</Label>
              <p className="text-sm text-muted-foreground">
                Recevez des offres exclusives et des nouvelles de la plateforme.
              </p>
            </div>
            <Switch 
              checked={settings.emailMarketing}
              onCheckedChange={() => handleToggle('emailMarketing')}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications Push</CardTitle>
          <CardDescription>Notifications sur votre navigateur ou mobile.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label className="text-base">Rappel de série (Streak)</Label>
              <p className="text-sm text-muted-foreground">
                Ne perdez jamais votre série de jours consécutifs.
              </p>
            </div>
            <Switch 
              checked={settings.pushStreak}
              onCheckedChange={() => handleToggle('pushStreak')}
            />
          </div>
          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label className="text-base">Nouveaux contenus</Label>
              <p className="text-sm text-muted-foreground">
                Soyez le premier informé des nouveaux modules.
              </p>
            </div>
            <Switch 
              checked={settings.pushNewCourse}
              onCheckedChange={() => handleToggle('pushNewCourse')}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
