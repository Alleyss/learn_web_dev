import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient()

async function main() {
    const count = await prisma.lesson.count();
    console.log(`LESSON COUNT: ${count}`);
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
