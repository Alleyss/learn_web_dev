"use client";

import TypingSpace from "@/components/TypingSpace";
import { LESSONS } from "@/lib/lessons";
import Link from "next/link";
import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";

interface LessonClientProps {
    lesson: any;
    userEmail?: string | null;
}

export default function LessonClient({ lesson, userEmail }: LessonClientProps) {
    const [currentCode, setCurrentCode] = useState("");
    const [result, setResult] = useState<{ score: number, wpm: number, accuracy: number } | null>(null);

    const handleComplete = async (stats: { wpm: number, accuracy: number, score: number }) => {
        setResult(stats);

        // Save progress to database
        if (userEmail) {
            try {
                const response = await fetch('/api/progress', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        lessonSlug: lesson.slug,
                        score: stats.score,
                        wpm: stats.wpm,
                        accuracy: stats.accuracy
                    })
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log('Progress saved:', data);
                }
            } catch (error) {
                console.error('Failed to save progress:', error);
            }
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="h-14 border-b border-border flex items-center justify-between px-6 bg-card shrink-0">
                <div className="flex items-center gap-4">
                    <Link href="/learn" className="p-2 hover:bg-accent rounded-full transition"><FaArrowLeft /></Link>
                    <div>
                        <h2 className="font-bold leading-none">{lesson.title}</h2>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">{lesson.type}</p>
                    </div>
                </div>
            </div>


            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 p-6 gap-6 overflow-auto">
                <div className="flex flex-col gap-4 w-full">
                    <div className="bg-accent/50 p-4 rounded-lg text-sm border border-border shrink-0">
                        <span className="font-bold text-primary">Mission: </span>
                        {lesson.description}
                    </div>

                    <div className="min-h-[500px]">
                        {result ? (
                            <div className="h-full flex flex-col items-center justify-center bg-card rounded-xl border border-border p-8 text-center animate-in zoom-in slide-in-from-bottom-5">
                                <h2 className="text-3xl font-black text-secondary mb-2">Lesson Complete!</h2>
                                <div className="text-6xl font-black mb-6 flex flex-col">
                                    {result.score}
                                    <span className="text-lg text-muted-foreground font-normal">pts</span>
                                </div>

                                <div className="grid grid-cols-2 gap-8 mb-8 w-full max-w-xs">
                                    <div>
                                        <div className="text-muted-foreground uppercase text-xs font-bold tracking-widest">Speed</div>
                                        <div className="text-2xl font-mono">{result.wpm} <span className="text-xs text-muted-foreground">WPM</span></div>
                                    </div>
                                    <div>
                                        <div className="text-muted-foreground uppercase text-xs font-bold tracking-widest">Accuracy</div>
                                        <div className="text-2xl font-mono">{result.accuracy}%</div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button onClick={() => window.location.reload()} className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition font-bold">Retry</button>
                                    <Link href={`/learn/${LESSONS[Math.min(lesson.order, LESSONS.length - 1)].slug}`} className="px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition font-bold shadow-lg shadow-primary/25">Next Lesson</Link>
                                </div>
                            </div>
                        ) : (
                            <TypingSpace
                                code={lesson.content}
                                onCodeChange={setCurrentCode}
                                onComplete={handleComplete}
                            />
                        )}
                    </div>
                </div>

                {/* HTML Preview Pane - Only for HTML lessons */}
                {lesson.type === 'html' && (
                    <div className="hidden lg:flex flex-col gap-4 w-full">
                        <div className="bg-white rounded-xl overflow-hidden border border-border flex flex-col shadow-lg h-[600px]">
                            <div className="bg-gray-100 text-gray-500 text-xs px-4 py-2 uppercase font-bold border-b tracking-wider flex justify-between items-center">
                                <span>HTML Preview</span>
                                <button
                                    onClick={() => {
                                        const iframe = document.getElementById('preview-iframe') as HTMLIFrameElement;
                                        if (iframe) {
                                            const doc = iframe.contentDocument;
                                            if (doc) {
                                                doc.open();
                                                doc.write(currentCode || lesson.content);
                                                doc.close();
                                            }
                                        }
                                    }}
                                    className="bg-primary text-white px-3 py-1 rounded text-[10px] hover:opacity-90 active:scale-95 transition"
                                >
                                    ▶ Run Code
                                </button>
                            </div>
                            <iframe
                                id="preview-iframe"
                                className="flex-1 w-full border-0 bg-white"
                                sandbox="allow-scripts"
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
