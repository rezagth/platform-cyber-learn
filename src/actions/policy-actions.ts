'use server'

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const createPolicySchema = z.object({
  title: z.string().min(5),
  content: z.string().min(20),
})

export async function createPolicy(formData: FormData) {
  const session = await auth()
  if (!session?.user?.organizationId || session.user.role !== 'ORG_ADMIN') {
    return { error: "Unauthorized" }
  }

  const title = formData.get("title") as string
  const content = formData.get("content") as string
  
  const validated = createPolicySchema.safeParse({ title, content })
  
  if (!validated.success) {
    return { error: "Invalid data" }
  }

  try {
    await prisma.policy.create({
      data: {
        title: validated.data.title,
        content: validated.data.content,
        organizationId: session.user.organizationId
      }
    })
    
    revalidatePath("/dashboard/org/policies")
    return { success: true }
  } catch (error) {
    return { error: "Failed to create policy" }
  }
}

export async function signPolicy(policyId: string) {
  const session = await auth()
  if (!session?.user?.id) {
    return { error: "Unauthorized" }
  }

  try {
    // Check if already signed
    const existing = await prisma.userPolicy.findUnique({
      where: {
        userId_policyId: {
          userId: session.user.id,
          policyId
        }
      }
    })

    if (existing) {
      return { error: "Already signed" }
    }

    await prisma.userPolicy.create({
      data: {
        userId: session.user.id,
        policyId
      }
    })

    revalidatePath("/dashboard/policies")
    revalidatePath("/dashboard") // Update dashboard stats if any
    return { success: true }
  } catch (error) {
    return { error: "Failed to sign policy" }
  }
}
