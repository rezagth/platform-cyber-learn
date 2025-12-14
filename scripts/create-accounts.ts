import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function ensureOrg() {
  let org = await prisma.organization.findFirst({ where: { name: "Acme Corp" } })
  if (!org) {
    org = await prisma.organization.create({
      data: { name: "Acme Corp", domain: "acme.test" }
    })
  }
  let team = await prisma.team.findFirst({ where: { name: "Security", organizationId: org.id } })
  if (!team) {
    team = await prisma.team.create({ data: { name: "Security", organizationId: org.id } })
  }
  return { org, team }
}

async function upsertUser(email: string, name: string, role: string, isPro = false, organizationId?: string, teamId?: string) {
  const password = "Test123!"
  const hash = await bcrypt.hash(password, 10)
  const user = await prisma.user.upsert({
    where: { email },
    update: { name, role, isPro, organizationId, teamId, password: hash },
    create: { email, name, role, isPro, organizationId, teamId, password: hash }
  })
  return { user, password }
}

async function run() {
  const { org, team } = await ensureOrg()
  const admin = await upsertUser("admin@acme.test", "Admin", "ADMIN", true, org.id, team.id)
  const manager = await upsertUser("manager@acme.test", "Manager", "MANAGER", true, org.id, team.id)
  const user = await upsertUser("user@acme.test", "User", "USER", false, org.id, team.id)

  console.log("Accounts ready:")
  console.table([
    { email: admin.user.email, role: admin.user.role, password: admin.password },
    { email: manager.user.email, role: manager.user.role, password: manager.password },
    { email: user.user.email, role: user.user.role, password: user.password },
  ])
}

run()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
