import { authOptions } from "@/lib/auth";
import prismadb from "@/lib/prismadb";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { lessonSlug, score, wpm, accuracy } = await req.json();

        // Get user
        const user = await prismadb.user.findUnique({
            where: { email: session.user.email }
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        // Calculate XP gain (score-based)
        const xpGain = Math.round(score / 2);

        // Calculate new level (every 100 XP = 1 level)
        const newXP = user.xp + xpGain;
        const newLevel = Math.floor(newXP / 100) + 1;

        // Update streak (simplified - just increment for now)
        const newStreak = user.streak + 1;

        // Save progress and update user stats in a transaction
        await prismadb.$transaction([
            // Upsert Progress (use lessonSlug as identifier)
            prismadb.progress.upsert({
                where: {
                    userId_lessonId: {
                        userId: user.id,
                        lessonId: lessonSlug // Using slug as ID for now
                    }
                },
                update: {
                    score,
                    wpm,
                    accuracy,
                    completedAt: new Date()
                },
                create: {
                    userId: user.id,
                    lessonId: lessonSlug,
                    score,
                    wpm,
                    accuracy
                }
            }),
            // Update User Stats
            prismadb.user.update({
                where: { id: user.id },
                data: {
                    xp: newXP,
                    level: newLevel,
                    streak: newStreak
                }
            })
        ]);

        return NextResponse.json({
            success: true,
            xpGained: xpGain,
            newLevel,
            newXP,
            newStreak
        });

    } catch (error) {
        console.error("Progress save error:", error);
        return NextResponse.json({ error: "Failed to save progress" }, { status: 500 });
    }
}
