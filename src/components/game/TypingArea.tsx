"use client";

import { useEffect, useRef, useState } from "react";
import { useTypingEngine } from "@/hooks/useTypingEngine";
import { usePlayerStore } from "@/store/usePlayerStore";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export function TypingArea() {
    const { words, typed, timeLeft, status, resetGame, handleInputChange, stats, errors, setDuration, isLoading, duration, difficulty, setDifficulty } = useTypingEngine(); // Added difficulty control
    const { addXp, addHistory } = usePlayerStore();
    const inputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState(false);

    // Focus when loaded
    useEffect(() => {
        if (!isLoading && status === "idle") {
            inputRef.current?.focus();
        }
    }, [isLoading, status]);

    // Focus input on mount and game reset
    useEffect(() => {
        if (status === "idle") {
            inputRef.current?.focus();
        }
    }, [status]);

    // Handle Game Finish
    useEffect(() => {
        if (status === "finish") {
            const baseXp = Math.round(stats.wpm * (stats.accuracy / 100));
            const bonusXp = stats.accuracy === 100 ? 50 : 0;
            const totalXp = Math.max(10, baseXp + bonusXp);

            addXp(totalXp);
            addHistory({
                date: Date.now(),
                wpm: stats.wpm,
                accuracy: stats.accuracy
            });

            // Victory Confetti
            if (stats.wpm > 30) {
                const duration = 3000;
                const animationEnd = Date.now() + duration;
                const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
                const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

                const interval: any = setInterval(function () {
                    const timeLeft = animationEnd - Date.now();
                    if (timeLeft <= 0) {
                        return clearInterval(interval);
                    }
                    const particleCount = 50 * (timeLeft / duration);
                    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
                    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
                }, 250);
            }
        }
    }, [status, stats.wpm, stats.accuracy, addXp]);

    const handleContainerClick = () => {
        inputRef.current?.focus();
    };

    const chars = words.split("");

    return (
        <div className="flex flex-col gap-8 w-full max-w-4xl max-h-[60vh]">
            {/* Hidden Input for Mobile/Accessibility */}
            <input
                ref={inputRef}
                type="text"
                className="opacity-0 absolute top-0 left-0 h-0 w-0 pointer-events-none"
                value={typed}
                onChange={handleInputChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoFocus
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
            />

            {/* HUD */}
            <div className="flex justify-between items-center text-xl font-mono text-primary font-bold">
                <div className="flex gap-4">
                    <div className="text-secondary">WPM: {stats.wpm}</div>
                    <div className="text-accent">ACC: {stats.accuracy}%</div>
                </div>

                {/* Difficulty Selection */}
                <div className="flex gap-2 bg-muted/50 p-1 rounded-lg">
                    {(['simple', 'advanced', 'complicated'] as const).map((diff) => (
                        <button
                            key={diff}
                            onClick={() => setDifficulty(diff)}
                            className={cn(
                                "px-3 py-1 rounded-md text-sm transition-all capitalize",
                                difficulty === diff
                                    ? "bg-secondary text-secondary-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                            disabled={status === "run"}
                        >
                            {diff}
                        </button>
                    ))}
                </div>

                {/* Timer Selection */}
                <div className="flex gap-2 bg-muted/50 p-1 rounded-lg">
                    {[15, 30, 60].map((d) => (
                        <button
                            key={d}
                            onClick={() => setDuration(d)}
                            className={cn(
                                "px-3 py-1 rounded-md text-sm transition-all",
                                duration === d
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                            disabled={status === "run"}
                        >
                            {d}s
                        </button>
                    ))}
                </div>

                <div className="text-4xl text-foreground/80 min-w-[3ch] text-right">{timeLeft}s</div>
            </div>

            {/* Game Board */}
            <div
                className={cn(
                    "relative bg-muted/20 border rounded-xl p-8 min-h-[300px] max-h-[400px] text-2xl font-mono leading-relaxed break-words overflow-hidden select-none shadow-[0_0_30px_-5px_var(--primary)] backdrop-blur-sm transition-all duration-300",
                    isFocused ? "border-primary shadow-[0_0_40px_-5px_var(--primary)]" : "border-border opacity-80 blur-[1px]",
                    "cursor-text"
                )}
                onClick={handleContainerClick}
            >
                {/* Loading State */}
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/50 z-20 rounded-xl backdrop-blur-[2px]">
                        <div className="text-xl font-bold text-foreground animate-pulse">Loading Words...</div>
                    </div>
                )}
                {/* Blur Overlay if not focused */}
                {!isFocused && status !== "finish" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/50 z-20 rounded-xl backdrop-blur-[2px]">
                        <div className="text-xl font-bold text-foreground animate-pulse">Click to Focus</div>
                    </div>
                )}

                {status === "finish" ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-md z-30 rounded-xl">
                        <h2 className="text-5xl font-bold text-primary mb-4">Game Over!</h2>
                        <div className="text-2xl mb-8 flex flex-col gap-2 text-center">
                            <p>WPM: <span className="text-secondary font-bold">{stats.wpm}</span></p>
                            <p>Accuracy: <span className="text-accent font-bold">{stats.accuracy}%</span></p>
                        </div>
                        <button
                            onClick={() => {
                                resetGame();
                                inputRef.current?.focus();
                            }}
                            className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-full hover:scale-105 transition-transform"
                        >
                            Play Again
                        </button>
                    </div>
                ) : null}

                <div className="relative z-0">
                    {chars.map((char, index) => {
                        const isTyped = index < typed.length;
                        const isCorrect = isTyped && typed[index] === char;
                        const isWrong = isTyped && typed[index] !== char;
                        const isCurrent = index === typed.length && status !== "finish" && isFocused;

                        return (
                            <span key={index} className="relative">
                                {isCurrent && (
                                    <motion.span
                                        layoutId="cursor"
                                        className="absolute -left-[1px] top-0 bottom-0 w-[2px] bg-primary animate-pulse shadow-[0_0_8px_2px_var(--primary)]"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.1 }}
                                    />
                                )}
                                <span
                                    className={cn(
                                        "transition-colors duration-100",
                                        isCorrect && "text-foreground",
                                        isWrong && "text-accent bg-accent/20 rounded-sm underline decoration-accent",
                                        !isTyped && "text-muted-foreground opacity-50"
                                    )}
                                >
                                    {char}
                                </span>
                            </span>
                        );
                    })}
                </div>
            </div>

            <div className="text-center text-muted-foreground text-sm">
                {status === "idle" ? "Start typing to begin..." : "Keep typing..."}
            </div>
        </div>
    );
}
