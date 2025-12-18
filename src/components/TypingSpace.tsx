"use client";

import { clsx } from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";

interface TypingSpaceProps {
    code: string;
    onComplete?: (stats: { wpm: number, accuracy: number, score: number }) => void;
    onCodeChange: (code: string) => void;
}

export default function TypingSpace({ code, onComplete, onCodeChange }: TypingSpaceProps) {
    const [input, setInput] = useState("");
    const [startTime, setStartTime] = useState<number | null>(null);
    const [endTime, setEndTime] = useState<number | null>(null);
    const [isFocused, setIsFocused] = useState(false);

    // Stats
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(100);

    const inputRef = useRef<HTMLTextAreaElement>(null);
    const codeContainerRef = useRef<HTMLDivElement>(null);

    // Sync scroll
    const handleScroll = () => {
        if (inputRef.current && codeContainerRef.current) {
            codeContainerRef.current.scrollTop = inputRef.current.scrollTop;
            codeContainerRef.current.scrollLeft = inputRef.current.scrollLeft;
        }
    };

    // Metrics Timer
    useEffect(() => {
        if (!startTime || endTime) return;

        const interval = setInterval(() => {
            const now = Date.now();
            const mins = (now - startTime) / 60000;
            const words = input.length / 5;
            setWpm(Math.round(words / mins));
        }, 1000);

        return () => clearInterval(interval);
    }, [startTime, endTime, input.length]);

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        if (!startTime && val.length > 0) setStartTime(Date.now());

        // Update basic metrics
        setInput(val);
        onCodeChange(val); // For Live Preview

        // Calculate Accuracy
        let errors = 0;
        for (let i = 0; i < val.length; i++) {
            if (val[i] !== code[i]) errors++;
        }
        const acc = val.length > 0 ? Math.round(((val.length - errors) / val.length) * 100) : 100;
        setAccuracy(acc);

        // Completion Check
        if (val.length >= code.length) {
            if (val === code) {
                const finishedTime = Date.now();
                setEndTime(finishedTime);

                // Final Stats
                const mins = (finishedTime - (startTime || Date.now())) / 60000;
                const finalWpm = Math.round((val.length / 5) / (mins || 0.001)); // Avoid div by 0

                if (onComplete) {
                    onComplete({
                        wpm: finalWpm,
                        accuracy: acc,
                        score: Math.round((acc * 0.6) + (Math.min(finalWpm, 80) * 0.5)) // Simple score
                    });
                }
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = inputRef.current!.selectionStart;
            const end = inputRef.current!.selectionEnd;
            const newVal = input.substring(0, start) + "  " + input.substring(end);

            setInput(newVal);
            onCodeChange(newVal);

            // Move cursor
            setTimeout(() => {
                inputRef.current!.selectionStart = inputRef.current!.selectionEnd = start + 2;
            }, 0);
        }
    };

    // Render Overlay
    const renderOverlay = useMemo(() => {
        return code.split('').map((char, index) => {
            const userChar = input[index];
            let displayChar = char;
            let className = "text-gray-400 opacity-60 blur-[0.5px] transition-all duration-300"; // Default

            if (userChar !== undefined) {
                // User has typed this index
                if (userChar === char) {
                    className = "text-secondary opacity-100 blur-0 font-bold shadow-green-500/50 drop-shadow-sm"; // Correct
                } else {
                    className = "text-error opacity-100 blur-0 bg-error/20 font-bold"; // Wrong
                    displayChar = userChar; // Show what the user actually typed
                }
            }

            return (
                <span key={index} className={className}>{displayChar}</span>
            );
        });
    }, [code, input]);

    return (
        <div className="flex flex-col h-full bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-white/5 relative group">

            {/* HUD */}
            <div className="absolute top-4 right-4 z-20 flex gap-4 text-xs font-mono bg-black/50 backdrop-blur px-3 py-1 rounded-full border border-white/10">
                <span className="text-secondary">WPM: {wpm}</span>
                <span className={clsx(accuracy < 90 ? "text-error" : "text-primary")}>ACC: {accuracy}%</span>
            </div>

            <div className="relative flex-1 font-mono text-lg overflow-hidden">

                {/* 1. Underlying Text (Rendered Overlay) */}
                <div
                    ref={codeContainerRef}
                    className="absolute inset-0 p-8 whitespace-pre-wrap break-all pointer-events-none"
                    style={{ fontFamily: '"Fira Code", monospace', lineHeight: 1.6 }}
                >
                    {renderOverlay}
                </div>

                {/* 2. Transparent Input Layer */}
                <textarea
                    ref={inputRef}
                    value={input}
                    onChange={handleInput}
                    onKeyDown={handleKeyDown}
                    onScroll={handleScroll}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="absolute inset-0 w-full h-full p-8 bg-transparent text-transparent caret-[#00ff88] outline-none resize-none overflow-auto"
                    style={{ fontFamily: '"Fira Code", monospace', lineHeight: 1.6 }}
                    spellCheck={false}
                    autoComplete="off"
                />

                {!isFocused && !input && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/40 backdrop-blur-sm z-10">
                        <span className="text-white/50 text-xl font-bold animate-pulse">Click to Start Typing</span>
                    </div>
                )}
            </div>
        </div>
    );
}
