import { authOptions } from "@/lib/auth";
import { LESSONS } from "@/lib/lessons";
import { getServerSession } from "next-auth";
import LessonClient from "./client";

export default async function LessonPage({ params }: { params: { slug: string } }) {
    const session = await getServerSession(authOptions);
    const lesson = LESSONS.find(l => l.slug === params.slug);

    if (!lesson) return <div className="p-8 text-center">Lesson not found</div>;

    return (
        <LessonClient
            lesson={lesson}
            userEmail={session?.user?.email}
        />
    );
}
