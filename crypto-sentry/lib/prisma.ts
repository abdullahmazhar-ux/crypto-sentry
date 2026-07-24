import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const prismaClient = new PrismaClient({ adapter });

export const prisma = globalForPrisma.prisma ?? (globalForPrisma.prisma = prismaClient);
