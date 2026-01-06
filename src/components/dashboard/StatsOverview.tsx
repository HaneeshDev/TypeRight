"use client";

import { usePlayerStore } from "@/store/usePlayerStore";
import { motion } from "framer-motion";

export function StatsOverview() {
    const { history } = usePlayerStore();

    const gamesPlayed = history.length;
    const maxWpm = Math.max(0, ...history.map(h => h.wpm));
    const avgWpm = gamesPlayed > 0
        ? Math.round(history.reduce((acc, curr) => acc + curr.wpm, 0) / gamesPlayed)
        : 0;

    const avgAcc = gamesPlayed > 0
        ? Math.round(history.reduce((acc, curr) => acc + curr.accuracy, 0) / gamesPlayed)
        : 0;

    const stats = [
        { label: "Games Played", value: gamesPlayed, color: "text-foreground" },
        { label: "Highest WPM", value: maxWpm, color: "text-primary" },
        { label: "Average WPM", value: avgWpm, color: "text-secondary" },
        { label: "Avg Accuracy", value: `${avgAcc}%`, color: "text-accent" },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mt-12">
            {stats.map((stat, i) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 bg-muted/20 border border-border rounded-xl flex flex-col items-center justify-center gap-2 backdrop-blur hover:bg-muted/30 transition-colors"
                >
                    <span className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</span>
                    <span className={`text-4xl font-bold font-mono ${stat.color}`}>{stat.value}</span>
                </motion.div>
            ))}
        </div>
    );
}
