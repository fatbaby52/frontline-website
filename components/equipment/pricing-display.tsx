import { cn } from "@/lib/utils";

interface PricingDisplayProps {
  dailyRate: number;
  weeklyRate?: string;
  className?: string;
  tone?: "light" | "dark";
}

export function PricingDisplay({
  dailyRate,
  weeklyRate,
  className,
  tone = "light",
}: PricingDisplayProps) {
  const muted = tone === "dark" ? "text-white/60" : "text-muted-foreground";
  const strong = tone === "dark" ? "text-lime" : "text-foreground";

  if (!weeklyRate) {
    return (
      <p className={cn("flex items-baseline gap-2", className)}>
        <span className={cn("rate-price text-4xl leading-none", strong)}>${dailyRate}</span>
        <span className={cn("text-sm", muted)}>a day</span>
      </p>
    );
  }

  return (
    <div className={className}>
      <p className={cn("text-sm", muted)}>Week, limited time</p>
      <p className="mt-1.5 flex flex-wrap items-baseline gap-x-3">
        <span className={cn("rate-price text-5xl leading-none", strong)}>{weeklyRate}</span>
        <span className={cn("text-base", muted)}>or ${dailyRate} a day</span>
      </p>
    </div>
  );
}
