import { PrismaRepository } from '@/packages/common/repository/prisma.repository';
import prisma from '@/packages/lib/db';

export class SiteSettingsRepository extends PrismaRepository<'siteSettings'> {
  constructor(prismaClient?: typeof prisma) {
    super('siteSettings', prismaClient);
  }
}
