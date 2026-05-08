import "dotenv/config";
import { prisma } from "@/lib/prisma";

const token = process.argv[2];
if (!token) {
  console.error("Usage: tsx scripts/check-token.ts <token>");
  process.exit(1);
}

async function main() {
  const record = await prisma.token.findUnique({ where: { token } });
  console.log(JSON.stringify(record, null, 2));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
