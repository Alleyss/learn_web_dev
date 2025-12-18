import { authOptions } from "@/lib/auth";
import { LESSONS } from "@/lib/lessons";
import prismadb from "@/lib/prismadb";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
        redirect("/auth");
    }

    // Fetch fresh user data
    const user = await prismadb.user.findUnique({
        where: { email: session.user.email },
        include: {
            progress: {
                orderBy: { completedAt: 'desc' },
                take: 10
            }
        }
    });

    if (!user) return null;

    return (
        <div className="max-w-5xl mx-auto p-8">
            <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-3xl font-bold text-white">
                    {user.name?.[0].toUpperCase()}
                </div>
                <div>
                    <h1 className="text-3xl font-bold">{user.name}</h1>
                    <p className="text-muted-foreground">{user.email}</p>
                </div>
                <div className="ml-auto flex gap-8 text-center">
                    <div>
                        <div className="text-2xl font-black text-secondary">{user.level}</div>
                        <div className="text-xs font-bold text-muted-foreground uppercase">Level</div>
                    </div>
                    <div>
                        <div className="text-2xl font-black text-secondary">{user.xp}</div>
                        <div className="text-xs font-bold text-muted-foreground uppercase">XP</div>
                    </div>
                    <div>
                        <div className="text-2xl font-black text-secondary">{user.streak}🔥</div>
                        <div className="text-xs font-bold text-muted-foreground uppercase">Streak</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border p-6 rounded-xl">
                    <h3 className="font-bold mb-4">Recent Progress</h3>
                    {user.progress.length === 0 ? (
                        <p className="text-muted-foreground">No lessons completed yet.</p>
                    ) : (
                        <ul className="space-y-2">
                            {user.progress.map((p) => {
                                const lesson = LESSONS.find(l => l.slug === p.lessonId);
                                return (
                                    <li key={p.id} className="flex justify-between p-2 hover:bg-black/5 rounded">
                                        <span className="font-medium">{lesson?.title || p.lessonId}</span>
                                        <span className="font-mono text-sm text-muted-foreground">{p.score} pts</span>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>

                <div className="bg-card border border-border p-6 rounded-xl">
                    <h3 className="font-bold mb-4">Activity Heatmap</h3>
                    <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: 28 }).map((_, i) => {
                            const hasActivity = user.progress.some((p) => {
                                const daysDiff = Math.floor((Date.now() - new Date(p.completedAt).getTime()) / (1000 * 60 * 60 * 24));
                                return daysDiff === (27 - i);
                            });
                            return (
                                <div
                                    key={i}
                                    className={`h-8 rounded ${hasActivity ? 'bg-primary' : 'bg-accent/20'}`}
                                    title={`${27 - i} days ago`}
                                />
                            );
                        })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Last 4 weeks</p>
                </div>
            </div>
        </div>
    );
}
