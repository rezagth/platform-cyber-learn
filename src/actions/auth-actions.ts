'use server'

import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"
import { z } from "zod"

const RegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
})

export async function registerUser(data: z.infer<typeof RegisterSchema>) {
  const validated = RegisterSchema.safeParse(data)

  if (!validated.success) {
    return { error: "Données invalides" }
  }

  const { name, email, password } = validated.data

  const existingUser = await prisma.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    return { error: "Cet email est déjà utilisé" }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      xp: 0,
      level: 1,
      currentStreak: 0
    }
  })

  return { success: "Compte créé avec succès !" }
}