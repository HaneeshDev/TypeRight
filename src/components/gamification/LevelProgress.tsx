"use client";

import { usePlayerStore } from "@/store/usePlayerStore";
import { motion } from "framer-motion";

export function LevelProgress() {
    const { xp, level } = usePlayerStore();

    // Level N starts at (N-1)*500 XP.
    // Level N ends at N*500 XP.
    const startXp = (level - 1) * 500;
    const endXp = level * 500;
    const currentLevelXp = xp - startXp;
    const requiredLevelXp = endXp - startXp; // Always 500 in this linear model

    const progress = Math.min(100, Math.max(0, (currentLevelXp / requiredLevelXp) * 100));

    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col items-end gap-2 w-64 bg-background/50 backdrop-blur p-4 rounded-lg border border-border">
            <div className="flex justify-between w-full font-bold">
                <span className="text-secondary text-lg">LVL {level}</span>
                <span className="text-muted-foreground text-sm">{xp} Total XP</span>
            </div>

            <div className="w-full h-3 bg-muted rounded-full overflow-hidden relative border border-white/5">
                <motion.div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                />
            </div>
            <div className="text-xs text-muted-foreground w-full text-right">
                {Math.round(currentLevelXp)} / {requiredLevelXp} XP to next level
            </div>
        </div>
    );
}
