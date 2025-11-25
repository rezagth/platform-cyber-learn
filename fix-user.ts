
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const email = "caca@caca.com"
  const hashedPassword = await bcrypt.hash("password123", 10)
  
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "caca",
      password: hashedPassword,
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0
    }
  })
  console.log(`User ${email} upserted:`, user)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
