"use client";

import { useState, useCallback, useEffect } from "react";
import { fetchWords, Difficulty } from "@/lib/api";

export type GameState = "idle" | "run" | "finish";

export interface TypingStats {
    wpm: number;
    accuracy: number;
    correctChars: number;
    incorrectChars: number;
    totalChars: number;
}

export const useTypingEngine = (initialDuration: number = 30) => {
    const [duration, setDuration] = useState<number>(initialDuration);
    const [difficulty, setDifficulty] = useState<Difficulty>('simple');
    const [status, setStatus] = useState<GameState>("idle");
    const [words, setWords] = useState<string>("");
    const [typed, setTyped] = useState<string>("");
    const [timeLeft, setTimeLeft] = useState<number>(initialDuration);
    const [errors, setErrors] = useState<number>(0);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Initialize game
    const resetGame = useCallback(async () => {
        setStatus("idle");
        setTyped("");
        setTimeLeft(duration);
        setErrors(0);
        setIsLoading(true);

        // Fetch new words each reset
        try {
            const newWords = await fetchWords(50, difficulty);
            setWords(newWords);
        } catch (error) {
            console.error(error);
            setWords("error fetching words");
        } finally {
            setIsLoading(false);
        }

    }, [duration, difficulty]);

    // Update difficulty handler
    const handleSetDifficulty = useCallback((newDifficulty: Difficulty) => {
        setDifficulty(newDifficulty);
        // Reset will be triggered by useEffect dependency
    }, []);

    // Update duration handler
    const handleSetDuration = useCallback((newDuration: number) => {
        setDuration(newDuration);
        setTimeLeft(newDuration);
    }, []);

    // Initial load & Duration/Difficulty Change Reset
    useEffect(() => {
        resetGame();
    }, [resetGame, duration, difficulty]);

    // Timer logic
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status === "run" && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        setStatus("finish");
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [status, timeLeft]);

    // Input handler
    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            if (status === "finish" || isLoading) return;

            const newValue = e.target.value;

            // Start game on first input
            if (status === "idle" && newValue.length > 0) {
                setStatus("run");
            }

            // Handle errors for added characters
            if (newValue.length > typed.length) {
                // Check all new characters (handles pasting too)
                for (let i = typed.length; i < newValue.length; i++) {
                    if (words[i] !== newValue[i]) {
                        setErrors(prev => prev + 1);
                    }
                }
            }

            setTyped(newValue);
        },
        [status, words, typed, isLoading]
    );

    // Calculate Stats
    const calculateStats = (): TypingStats => {
        const timeElapsed = duration - timeLeft;
        const timeInMinutes = timeElapsed > 0 ? timeElapsed / 60 : 0.0001; // Avoid div by 0

        const correctChars = typed.split('').filter((char, i) => char === words[i]).length;

        const wpm = Math.max(0, Math.round((correctChars / 5) / timeInMinutes));
        const accuracy = typed.length > 0
            ? Math.max(0, Math.round((correctChars / typed.length) * 100))
            : 100;

        return {
            wpm,
            accuracy,
            correctChars,
            incorrectChars: errors,
            totalChars: typed.length
        };
    };

    return {
        status,
        words,
        typed,
        timeLeft,
        errors,
        resetGame,
        handleInputChange,
        stats: calculateStats(),
        isLoading,
        duration,
        setDuration: handleSetDuration,
        difficulty,
        setDifficulty: handleSetDifficulty
    };
};
