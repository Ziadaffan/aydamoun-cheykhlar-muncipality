import { PrismaRepository } from '@/packages/common/repository/prisma.repository';
import prisma from '@/packages/lib/db';

export class VillageStoryRepository extends PrismaRepository<'villageStory'> {
  constructor(prismaClient?: typeof prisma) {
    super('villageStory', prismaClient);
  }
}
