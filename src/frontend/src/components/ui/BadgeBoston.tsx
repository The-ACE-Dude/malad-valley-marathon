import { Trophy } from "lucide-react";

interface BadgeBostonProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { trophy: 24, bq: "text-3xl", padding: "p-4" },
  md: { trophy: 36, bq: "text-5xl", padding: "p-6" },
  lg: { trophy: 48, bq: "text-6xl", padding: "p-8" },
};

export default function BadgeBoston({
  className = "",
  size = "md",
}: BadgeBostonProps) {
  const s = sizeMap[size];
  return (
    <div
      className={`rounded-2xl border-2 border-[#E8A835] bg-[#E8A835]/10 ${s.padding} text-center ${className}`}
      style={{ boxShadow: "0 0 20px rgba(232, 168, 53, 0.2)" }}
      data-ocid="boston_qualifier_badge"
    >
      <Trophy size={s.trophy} className="text-[#E8A835] mx-auto mb-2" />
      <div className={`${s.bq} font-black text-[#E8A835] leading-none`}>BQ</div>
      <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground mt-1">
        Boston Qualifier
      </div>
      <div className="text-xs text-muted-foreground mt-1">
        USATF Certified Course
      </div>
    </div>
  );
}
