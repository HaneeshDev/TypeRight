"use client";

import { usePlayerStore } from "@/store/usePlayerStore";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { motion } from "framer-motion";

export function StatsChart() {
    const { history } = usePlayerStore();

    if (history.length < 2) {
        return (
            <div className="h-64 flex items-center justify-center border border-dashed border-border rounded-xl text-muted-foreground p-8">
                Complete at least 2 games to see your progress graph!
            </div>
        );
    }

    // Reverse history for chart (oldest first)
    const data = [...history].reverse().map((game, i) => ({
        name: i + 1,
        wpm: game.wpm,
        accuracy: game.accuracy
    }));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full h-[300px] p-4 bg-muted/10 border border-border rounded-xl mt-8"
        >
            <h3 className="text-xl font-bold mb-4 text-primary">WPM History</h3>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #2a2a40', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Line type="monotone" dataKey="wpm" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--primary)' }} />
                    <Line type="monotone" dataKey="accuracy" stroke="var(--secondary)" strokeWidth={1} strokeDasharray="5 5" />
                </LineChart>
            </ResponsiveContainer>
        </motion.div>
    );
}
