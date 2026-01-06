import { TypingArea } from "@/components/game/TypingArea";
import { LevelProgress } from "@/components/gamification/LevelProgress";
import { StatsChart } from "@/components/dashboard/StatsChart";
import { StatsOverview } from "@/components/dashboard/StatsOverview";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-20 min-h-[80vh] relative">
      <div className="fixed top-6 left-6 z-50">
        <ThemeSwitcher />
      </div>

      <LevelProgress />

      <div className="text-center space-y-2">
        <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]">
          SageType
        </h1>
        <p className="text-muted-foreground text-xl">
          Cultivate Focus. Master Speed.
        </p>
      </div>

      <TypingArea />

      <div className="w-full max-w-4xl flex flex-col gap-8">
        <StatsOverview />
        <StatsChart />
      </div>
    </div>
  );
}
