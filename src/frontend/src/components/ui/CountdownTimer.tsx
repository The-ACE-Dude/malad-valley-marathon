import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: Date;
}

function getTimeLeft(target: Date): TimeLeft | null {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() =>
    getTimeLeft(targetDate),
  );

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (!timeLeft) {
    return (
      <div className="text-center">
        <p className="text-2xl font-black text-[#E8A835] tracking-wide">
          Race Day Has Arrived!
        </p>
      </div>
    );
  }

  const units: { value: number; label: string }[] = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <div
      className="flex gap-3 md:gap-4 justify-center flex-wrap"
      data-ocid="countdown_timer"
    >
      {units.map(({ value, label }) => (
        <div
          key={label}
          className="border border-[#E8A835]/40 rounded-xl bg-background/50 backdrop-blur p-4 text-center min-w-[72px] md:min-w-[88px]"
        >
          <div className="text-4xl md:text-5xl font-black text-[#E8A835] tabular-nums leading-none">
            {String(value).padStart(2, "0")}
          </div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
