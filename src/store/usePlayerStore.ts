"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PlayerState {
    xp: number;
    level: number;
    history: GameHistory[];
    addXp: (amount: number) => void;
    addHistory: (result: GameHistory) => void;
}

export interface GameHistory {
    date: number;
    wpm: number;
    accuracy: number;
}

// XP Curve: Level * 1000 to advance? Or geometric?
// Simple: Level N requires N * 500 XP total? 
// Let's use specific threshold: NextLevel = Level * 500.
// Cumulative logic handled manually.

export const usePlayerStore = create<PlayerState>()(
    persist(
        (set, get) => ({
            xp: 0,
            level: 1,
            history: [],
            addHistory: (result) => set((state) => ({ history: [result, ...state.history] })),
            addXp: (amount: number) => {
                const currentXp = get().xp + amount;
                let currentLevel = get().level;

                // Check for level up
                // Formula: XP needed for next level = currentLevel * 200
                let xpNeeded = currentLevel * 200;

                // Simple loop to handle multiple level ups (rare but possible)
                let newLevel = currentLevel;
                let remainingXp = currentXp;

                // We accumulate XP. Level is derived? 
                // Or we spend XP to level up?
                // Standard RPG: Cumulative XP determines level.
                // Let's keep it simple: Total XP is stored. Level is derived from Total XP? 
                // No, typically store both for easy access, or just calculate.
                // Let's store XP and Level.

                // Wait, 'xp' usually resets or we track 'current level progress'.
                // Let's say 'xp' is TOTAL XP.

                // Calculate Level from Total XP:
                // Level 1: 0-200
                // Level 2: 200-500
                // ...

                // Actually, easier implementation:
                // just add XP, then see if we crossed threshold.
                // Threshold for Level L = 200 * L^1.5 approx? 

                // Let's just increment level if curXP >= threshold.
                // But need to know threshold of NEXT level.

                const nextLevelThreshold = (currentLevel) * 200 + (currentLevel * currentLevel * 50); // parabolic curve

                // Allow strictly accumulation
                // If we want a progress bar "0 to 100%", we need "xpInCurrentLevel" vs "xpRequiredForNextLevel".

                set({ xp: currentXp });

                // Very basic: Every 500 XP is a level for MVP
                const calculatedLevel = Math.floor(currentXp / 500) + 1;
                if (calculatedLevel > currentLevel) {
                    set({ level: calculatedLevel });
                    // Could trigger a "LEVEL UP" event/sound here via a transient state or callback
                }
            },
        }),
        {
            name: "typemaster-storage",
        }
    )
);

export const getNextLevelXp = (level: number) => level * 500;
