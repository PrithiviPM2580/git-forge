import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../generated/prisma/client";

const prismaForThis = globalThis as unknown as { prisma: PrismaClient };

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const adapter = new PrismaNeon({
  connectionString,
});

const prisma = prismaForThis.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  prismaForThis.prisma = prisma;
}

export default prisma;
