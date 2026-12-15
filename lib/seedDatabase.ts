import { clientPermissions, locations, permissions, roles, sponsors } from '../config/data'
import { encryptPassword } from './helpers'
import { prisma } from './prisma.db'

type Admin = {
  email: string
  name: string
  password: string
}

export async function seedDatabase(admin: Admin, reset = false) {
  const password = await encryptPassword({ password: admin.password })

  return prisma.$transaction(async db => {
    if (reset) {
      await db.location.deleteMany()
      await db.sponsor.deleteMany()
      await db.user.deleteMany()
      await db.permission.deleteMany()
      await db.clientPermission.deleteMany()
      await db.role.deleteMany()
    }

    for (const role of roles) {
      await db.role.upsert({
        where: { type: role.type },
        create: role,
        update: {},
      })
    }

    for (const permission of permissions) {
      const { method, route } = permission
      await db.permission.upsert({
        where: { method_route: { method, route } },
        update: permission,
        create: permission,
      })
    }

    for (const permission of clientPermissions) {
      await db.clientPermission.upsert({
        where: { path: permission.path },
        update: permission,
        create: permission,
      })
    }

    const superAdmin = await db.role.update({
      where: { type: 'SUPER_ADMIN' },
      data: {
        permissions: {
          connect: permissions.map(({ method, route }) => ({ method_route: { method, route } })),
        },
        clientPermissions: {
          connect: clientPermissions.map(({ path }) => ({ path })),
        },
      },
    })

    const email = admin.email.trim().toLowerCase()
    const user = await db.user.upsert({
      where: { email },
      create: { email, password, name: admin.name, confirmed: true, roleId: superAdmin.id },
      update: {},
    })

    if (user.roleId !== superAdmin.id) {
      throw new Error('The bootstrap email already belongs to a non-admin account.')
    }

    if (!(await db.sponsor.findFirst({ where: { name: sponsors.name } }))) {
      await db.sponsor.create({ data: { name: sponsors.name, createdById: user.id } })
    }

    if (!(await db.location.findFirst({ where: { name: locations.name } }))) {
      await db.location.create({ data: { name: locations.name, createdById: user.id } })
    }

    return {
      users: await db.user.count(),
      permissions: await db.permission.count(),
      clientPermissions: await db.clientPermission.count(),
      roles: await db.role.count(),
      sponsors: await db.sponsor.count(),
      locations: await db.location.count(),
    }
  }, { timeout: 30_000 })
}
