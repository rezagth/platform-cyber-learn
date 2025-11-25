
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const email = "caca@caca.com"
  const user = await prisma.user.findUnique({
    where: { email },
  })
  console.log(`User ${email}:`, user)
  
  const allUsers = await prisma.user.findMany()
  console.log("All users:", allUsers.map(u => u.email))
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
