import "dotenv/config";
import { prisma } from "@/lib/prisma";

const id = process.argv[2];
if (!id) {
  console.error("Usage: tsx scripts/check-user.ts <userId>");
  process.exit(1);
}

async function main() {
  const user = await prisma.user.findUnique({ where: { id } });
  console.log(JSON.stringify(user, null, 2));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
