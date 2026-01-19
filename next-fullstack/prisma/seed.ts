import { PrismaClient } from "../app/generated/prisma/client"

import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({connectionString: process.env.DATABASE_URL!,})

const prisma =  new PrismaClient({ adapter });
// const globalForPrisma = global as unknown as { prisma: PrismaClient }

// const prisma = globalForPrisma.prisma || new PrismaClient({adapter})

// if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

async function main() {
    const demoUserId = "944748f7-5f38-4d87-beba-a4a57ba36662"

    await prisma.product.createMany({
        data: Array.from({ length: 25 }).map((_, i) => ({
            userId: demoUserId,
            name: `Product ${i + 1}`,
            price: (Math.random() * 90 + 10).toFixed(2),
            quantity: Math.floor(Math.random() * 20),
            lowStockAt: 5,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
        })),
    });

    console.log("Seed data created successfully!");
    console.log("Created 25 products for user:", demoUserId);

}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
