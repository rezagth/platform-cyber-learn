'use server'

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const createTeamSchema = z.object({
  name: z.string().min(2),
})

export async function createTeam(formData: FormData) {
  const session = await auth()
  if (!session?.user?.organizationId) {
    return { error: "Unauthorized" }
  }

  const name = formData.get("name") as string
  
  const validated = createTeamSchema.safeParse({ name })
  
  if (!validated.success) {
    return { error: "Invalid data" }
  }

  try {
    await prisma.team.create({
      data: {
        name: validated.data.name,
        organizationId: session.user.organizationId
      }
    })
    
    revalidatePath("/dashboard/org/teams")
    return { success: true }
  } catch (error) {
    return { error: "Failed to create team" }
  }
}

const inviteUserSchema = z.object({
  email: z.string().email(),
  role: z.enum(["USER", "ORG_ADMIN", "MANAGER"]).default("USER"),
})

export async function inviteUser(formData: FormData) {
  const session = await auth()
  if (!session?.user?.organizationId) {
    return { error: "Unauthorized" }
  }

  const email = formData.get("email") as string
  const role = formData.get("role") as string || "USER"
  
  const validated = inviteUserSchema.safeParse({ email, role })
  
  if (!validated.success) {
    return { error: "Invalid data" }
  }

  try {
    // Check if user is already in the org
    const existingUser = await prisma.user.findFirst({
      where: { 
        email: validated.data.email,
        organizationId: session.user.organizationId
      }
    })

    if (existingUser) {
      return { error: "User already in organization" }
    }

    // Create invite
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    const expires = new Date()
    expires.setDate(expires.getDate() + 7) // 7 days

    await prisma.organizationInvite.create({
      data: {
        email: validated.data.email,
        role: validated.data.role,
        organizationId: session.user.organizationId,
        token,
        expires
      }
    })
    
    // In a real app, send email here using Resend or SendGrid
    console.log(`INVITE LINK: http://localhost:3000/invite/${token}`)

    revalidatePath("/dashboard/org/users")
    return { success: true, message: "Invitation sent" }
  } catch (error) {
    console.error(error)
    return { error: "Failed to invite user" }
  }
}

const createOrganizationSchema = z.object({
  name: z.string().min(2),
  domain: z.string().optional(),
})

export async function createOrganization(formData: FormData) {
  const session = await auth()
  // Check if user is platform admin
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { error: "Unauthorized" }
  }

  const name = formData.get("name") as string
  const domain = formData.get("domain") as string
  
  const validated = createOrganizationSchema.safeParse({ name, domain })
  
  if (!validated.success) {
    return { error: "Invalid data" }
  }

  try {
    await prisma.organization.create({
      data: {
        name: validated.data.name,
        domain: validated.data.domain || null,
      }
    })
    
    revalidatePath("/admin/organizations")
    return { success: true }
  } catch (error) {
    return { error: "Failed to create organization" }
  }
}

export async function joinOrganization(orgId: string) {
  const session = await auth()
  const currentUser = await prisma.user.findUnique({
    where: { email: session?.user?.email || "" }
  })

  if (currentUser?.role !== "ADMIN") {
    return { error: "Unauthorized" }
  }

  try {
    await prisma.user.update({
      where: { id: currentUser.id },
      data: { 
        organizationId: orgId,
        role: "ORG_ADMIN" // Also make them Org Admin so they can manage it
      }
    })
    
    revalidatePath("/admin/organizations")
    revalidatePath("/dashboard")
    return { success: true }
  } catch (error) {
    return { error: "Failed to join organization" }
  }
}
