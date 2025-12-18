const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
    const count = await prisma.lesson.count();
    console.log('LESSON COUNT:', count);

    if (count > 0) {
        const first = await prisma.lesson.findFirst();
        console.log('First Lesson:', first);
    }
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
