import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const tarefas = await prisma.tarefas.findMany({
    orderBy: { created_at: 'desc' },
    take: 5
  });
  console.log("Last 5 tarefas:");
  tarefas.forEach(t => console.log(typeof t.tags, t.tags, t.title));
}

main().catch(console.error).finally(() => prisma.$disconnect());
