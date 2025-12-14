import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function run() {
  const email = process.env.SUPERUSER_EMAIL || "admin@example.com"
  const password = process.env.SUPERUSER_PASSWORD || "Admin123!"

  const hash = await bcrypt.hash(password, 10)

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hash,
      role: "ADMIN",
      isPro: true,
    },
    create: {
      email,
      name: "Super Admin",
      password: hash,
      role: "ADMIN",
      isPro: true,
    },
  })

  console.log("Superuser ready:")
  console.log({ email, password, id: user.id, role: user.role, isPro: user.isPro })
}

run()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
