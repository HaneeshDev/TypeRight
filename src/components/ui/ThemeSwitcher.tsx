"use client";

import { useEffect, useState } from "react";
import { Monitor, Sun, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "cyberpunk" | "zen" | "terminal";

export function ThemeSwitcher() {
    const [theme, setTheme] = useState<Theme>("cyberpunk");

    useEffect(() => {
        const saved = localStorage.getItem("tm-theme") as Theme;
        if (saved) setTheme(saved);
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("tm-theme", theme);
    }, [theme]);

    return (
        <div className="flex gap-2 bg-muted p-1 rounded-full border border-border">
            <button
                onClick={() => setTheme("cyberpunk")}
                className={cn(
                    "p-2 rounded-full transition-all",
                    theme === "cyberpunk" ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
                title="Cyberpunk"
            >
                <Monitor size={18} />
            </button>
            <button
                onClick={() => setTheme("zen")}
                className={cn(
                    "p-2 rounded-full transition-all",
                    theme === "zen" ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
                title="Zen"
            >
                <Sun size={18} />
            </button>
            <button
                onClick={() => setTheme("terminal")}
                className={cn(
                    "p-2 rounded-full transition-all",
                    theme === "terminal" ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
                title="Terminal"
            >
                <Terminal size={18} />
            </button>
        </div>
    );
}
