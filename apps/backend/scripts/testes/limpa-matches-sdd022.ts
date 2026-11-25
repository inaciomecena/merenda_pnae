import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const r = await prisma.match.updateMany({
    where: { deletedAt: null, origemMatch: 'AUTOMATICO', status: { not: 'APROVADO' } },
    data: { deletedAt: new Date(), updatedBy: 'sdd022-cleanup' },
  });
  console.log('matches automaticos removidos (soft delete):', r.count);
}
main().finally(() => prisma.$disconnect());
