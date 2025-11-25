"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  BookOpen, 
  Bot, 
  Frame, 
  LifeBuoy, 
  Map, 
  PieChart, 
  Send, 
  Settings2, 
  SquareTerminal,
  Shield,
  ChevronsUpDown,
  Sparkles,
  BadgeCheck,
  CreditCard,
  Bell,
  LogOut,
  ChevronRight,
  Trophy,
  Lock,
  Building2
} from "lucide-react"
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { signOut } from "next-auth/react"

const data = {
  navMain: [
    {
      title: "Plateforme",
      url: "/dashboard",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Tableau de bord",
          url: "/dashboard",
        },
        {
          title: "Historique",
          url: "/dashboard/history",
        },
        {
          title: "Favoris",
          url: "/dashboard/favorites",
        },
        {
          title: "Classement",
          url: "/dashboard/leaderboard",
        },
      ],
    },
    {
      title: "Administration",
      url: "/admin",
      icon: Lock,
      items: [
        {
          title: "Vue d'ensemble",
          url: "/admin",
        },
        {
          title: "Utilisateurs",
          url: "/admin/users",
        },
        {
          title: "Cours",
          url: "/admin/courses",
        },
      ],
    },
    {
      title: "Formations",
      url: "/dashboard/courses",
      icon: Bot,
      items: [
        {
          title: "Catalogue",
          url: "/dashboard/courses",
        },
        {
          title: "Mes cours",
          url: "/dashboard/courses",
        },
        {
          title: "Certifications",
          url: "/dashboard/profile",
        },
        {
          title: "Documents & Chartes",
          url: "/dashboard/policies",
        },
      ],
    },
    {
      title: "Documentation",
      url: "/dashboard/documentation",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "/dashboard/documentation#intro",
        },
        {
          title: "Guide de démarrage",
          url: "/dashboard/documentation#start",
        },
        {
          title: "Tutoriels",
          url: "/dashboard/documentation#tutorials",
        },
      ],
    },
    {
      title: "Paramètres",
      url: "/dashboard/settings",
      icon: Settings2,
      items: [
        {
          title: "Général",
          url: "/dashboard/settings",
        },
        {
          title: "Sécurité",
          url: "/dashboard/settings/security",
        },
        {
          title: "Facturation",
          url: "/dashboard/billing",
        },
      ],
    },
  ],
  projects: [],
  navSecondary: [
    {
      title: "Support",
      url: "/dashboard/support",
      icon: LifeBuoy,
    },
    {
      title: "Feedback",
      url: "/dashboard/feedback",
      icon: Send,
    },
  ],
}

interface SidebarProps extends React.ComponentProps<typeof ShadcnSidebar> {
  user: {
    name?: string | null
    email?: string | null
    image?: string | null
    organizationId?: string | null
    role?: string | null
  }
}

export function Sidebar({ user, ...props }: SidebarProps) {
  const pathname = usePathname()

  const navMain = React.useMemo(() => {
    // Create a shallow copy of the array, and shallow copy the items we want to modify
    // We avoid JSON.parse(JSON.stringify) because it strips function components (icons)
    let items = data.navMain.map(item => ({ ...item }));
    
    // Filter out Administration if not admin
    if (user?.role !== 'ADMIN') {
      items = items.filter(item => item.title !== "Administration");
    }

    // Remove "Historique" and "Favoris" from "Plateforme"
    const platformItemIndex = items.findIndex(item => item.title === "Plateforme");
    if (platformItemIndex !== -1) {
        const platformItem = { ...items[platformItemIndex] };
        if (platformItem.items) {
             platformItem.items = platformItem.items.filter(subItem => 
                subItem.title !== "Historique" && subItem.title !== "Favoris"
            );
        }
        items[platformItemIndex] = platformItem;
    }

    // Remove "Mes cours" from "Formations"
    const formationItemIndex = items.findIndex(item => item.title === "Formations");
    if (formationItemIndex !== -1) {
        const formationItem = { ...items[formationItemIndex] };
        if (formationItem.items) {
            formationItem.items = formationItem.items.filter(subItem => 
                subItem.title !== "Mes cours"
            );

            // Hide "Documents & Chartes" if not in org
            if (!user?.organizationId) {
                formationItem.items = formationItem.items.filter(subItem => 
                    subItem.title !== "Documents & Chartes"
                );
            }
        }
        items[formationItemIndex] = formationItem;
    }
    
    if (user?.organizationId) {
      items.splice(1, 0, {
        title: "Entreprise",
        url: "/dashboard/org",
        icon: Building2,
        isActive: pathname.startsWith("/dashboard/org"),
        items: [
          {
            title: "Vue d'ensemble",
            url: "/dashboard/org",
          },
          {
            title: "Équipes",
            url: "/dashboard/org/teams",
          },
          {
            title: "Utilisateurs",
            url: "/dashboard/org/users",
          },
          {
            title: "Politiques",
            url: "/dashboard/org/policies",
          },
        ],
      })
    }
    return items
  }, [user?.organizationId, user?.role, pathname])

  return (
    <ShadcnSidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <Shield className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">CyberPlatform</span>
                  <span className="truncate text-xs">Enterprise</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {navMain.map((item) => (
              <Collapsible
                key={item.title}
                asChild
                defaultOpen={item.isActive}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild isActive={pathname === subItem.url}>
                            <Link href={subItem.url}>
                              <span>{subItem.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navSecondary.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild size="sm">
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={user?.image || ""} alt={user?.name || ""} />
                    <AvatarFallback className="rounded-lg">
                        {user?.name?.slice(0, 2)?.toUpperCase() || "CN"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{user?.name}</span>
                    <span className="truncate text-xs">{user?.email}</span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage src={user?.image || ""} alt={user?.name || ""} />
                      <AvatarFallback className="rounded-lg">
                        {user?.name?.slice(0, 2)?.toUpperCase() || "CN"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">{user?.name}</span>
                      <span className="truncate text-xs">{user?.email}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/upgrade">
                      <Sparkles className="mr-2 size-4" />
                      Passer à Pro
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/account">
                      <BadgeCheck className="mr-2 size-4" />
                      Compte
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/billing">
                      <CreditCard className="mr-2 size-4" />
                      Facturation
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/notifications">
                      <Bell className="mr-2 size-4" />
                      Notifications
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut()}>
                  <LogOut className="mr-2 size-4" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </ShadcnSidebar>
  )
}
