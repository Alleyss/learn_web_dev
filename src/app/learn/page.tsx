import { authOptions } from "@/lib/auth";
import { LESSONS } from "@/lib/lessons";
import prismadb from "@/lib/prismadb";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { FaCheckCircle, FaCss3Alt, FaHtml5, FaJs, FaLaptopCode } from "react-icons/fa";

export default async function LearnPage() {
    const session = await getServerSession(authOptions);

    // Fetch user's completed lessons
    let completedLessons: string[] = [];
    if (session?.user?.email) {
        const user = await prismadb.user.findUnique({
            where: { email: session.user.email },
            include: { progress: true }
        });
        completedLessons = user?.progress.map(p => p.lessonId) || [];
    }

    const getIcon = (type: string) => {
        switch (type) {
            case 'html': return <FaHtml5 />;
            case 'css': return <FaCss3Alt />;
            case 'js': return <FaJs />;
            default: return <FaLaptopCode />;
        }
    };

    // Group lessons by category
    const categories = [
        { name: 'HTML Mastery', type: 'html', icon: <FaHtml5 className="text-3xl" />, color: 'text-orange-500' },
        { name: 'CSS Styling', type: 'css', icon: <FaCss3Alt className="text-3xl" />, color: 'text-blue-500' },
        { name: 'JavaScript Logic', type: 'js', icon: <FaJs className="text-3xl" />, color: 'text-yellow-500' },
        { name: 'Mini Projects', type: 'project', icon: <FaLaptopCode className="text-3xl" />, color: 'text-purple-500' }
    ];

    return (
        <div className="h-full overflow-auto">
            <div className="max-w-7xl mx-auto p-8">
                <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Curriculum</h1>
                <p className="text-muted-foreground mb-10 text-lg">Select a module to begin your journey.</p>

                {categories.map(category => {
                    const categoryLessons = LESSONS.filter(l =>
                        l.type === category.type ||
                        (category.type === 'project' && l.slug.startsWith('proj'))
                    );

                    if (categoryLessons.length === 0) return null;

                    return (
                        <div key={category.type} className="mb-12">
                            <div className="flex items-center gap-3 mb-6">
                                <div className={category.color}>{category.icon}</div>
                                <h2 className="text-2xl font-bold">{category.name}</h2>
                                <span className="text-sm text-muted-foreground">
                                    ({categoryLessons.filter(l => completedLessons.includes(l.slug)).length}/{categoryLessons.length} completed)
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {categoryLessons.map((lesson) => {
                                    const isCompleted = completedLessons.includes(lesson.slug);

                                    return (
                                        <Link href={`/learn/${lesson.slug}`} key={lesson.id} className="group block bg-card border border-border p-6 rounded-xl hover:border-primary hover:bg-secondary/5 transition duration-300 hover:shadow-xl hover:shadow-primary/10 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition text-6xl transform rotate-12 group-hover:rotate-0">
                                                {getIcon(lesson.type)}
                                            </div>

                                            {isCompleted && (
                                                <div className="absolute top-2 right-2 z-20">
                                                    <FaCheckCircle className="text-green-500 text-xl" />
                                                </div>
                                            )}

                                            <div className="flex justify-between items-start mb-4 relative z-10">
                                                <div className={`p-3 rounded-lg text-2xl transition bg-accent text-foreground group-hover:scale-110 shadow-sm border border-white/5`}>
                                                    {getIcon(lesson.type)}
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-wider bg-secondary/10 text-secondary px-2 py-1 rounded border border-secondary/20">
                                                    {lesson.type}
                                                </span>
                                            </div>
                                            <h3 className="font-bold text-lg mb-2 relative z-10 group-hover:text-primary transition-colors line-clamp-1">{lesson.title}</h3>
                                            <p className="text-sm text-muted-foreground relative z-10 line-clamp-2">{lesson.description}</p>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
