import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { RaceCategory } from "@/types";
import { Check } from "lucide-react";

interface RaceOption {
  id: RaceCategory;
  label: string;
  distance: string;
  earlyBird: number;
  regular: number;
  startTime: string;
  perks: string[];
  capacity: number;
  enrolled: number;
  popular?: boolean;
  bqEligible?: boolean;
}

const RACES: RaceOption[] = [
  {
    id: "marathon",
    label: "Marathon",
    distance: "26.2 Miles",
    earlyBird: 125,
    regular: 145,
    startTime: "7:00 AM Start",
    perks: [
      "BQ eligible",
      "Chip timing",
      "Finisher medal",
      "Premium shirt",
      "Post-race food",
    ],
    capacity: 500,
    enrolled: 340,
    popular: true,
    bqEligible: true,
  },
  {
    id: "half-marathon",
    label: "Half Marathon",
    distance: "13.1 Miles",
    earlyBird: 85,
    regular: 100,
    startTime: "7:30 AM Start",
    perks: ["Chip timing", "Finisher medal", "Race shirt", "Post-race food"],
    capacity: 500,
    enrolled: 225,
  },
  {
    id: "10k",
    label: "10K",
    distance: "6.2 Miles",
    earlyBird: 55,
    regular: 65,
    startTime: "8:00 AM Start",
    perks: ["Finisher medal", "Race shirt", "Post-race food"],
    capacity: 300,
    enrolled: 90,
  },
  {
    id: "5k",
    label: "5K",
    distance: "3.1 Miles",
    earlyBird: 35,
    regular: 45,
    startTime: "8:15 AM Start",
    perks: ["Finisher medal", "Race shirt"],
    capacity: 400,
    enrolled: 100,
  },
];

interface Step1Props {
  selected: RaceCategory | null;
  onSelect: (race: RaceCategory) => void;
  onNext: () => void;
}

export default function Step1Race({ selected, onSelect, onNext }: Step1Props) {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {RACES.map((race) => {
          const pct = Math.round((race.enrolled / race.capacity) * 100);
          const isSelected = selected === race.id;
          return (
            <button
              key={race.id}
              type="button"
              data-ocid={`race_card.${race.id}`}
              onClick={() => onSelect(race.id)}
              className={`relative text-left p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-[#E8A835] bg-[#E8A835]/5 shadow-md"
                  : "border-border bg-card hover:border-[#E8A835]/50 hover:shadow-sm"
              }`}
            >
              {race.popular && (
                <Badge className="absolute top-3 right-3 bg-[#E8A835] text-[#0A1628] text-xs font-bold">
                  Most Popular
                </Badge>
              )}
              {isSelected && (
                <div className="absolute top-3 left-3 w-6 h-6 bg-[#E8A835] rounded-full flex items-center justify-center">
                  <Check size={14} className="text-[#0A1628]" />
                </div>
              )}
              <div className={`mb-3 ${isSelected ? "ml-8" : ""}`}>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <h3 className="text-xl font-bold text-foreground">
                    {race.label}
                  </h3>
                  <span className="text-muted-foreground text-sm">
                    {race.distance}
                  </span>
                  {race.bqEligible && (
                    <span className="text-[10px] font-bold bg-[#1A3A2A] text-[#E8A835] px-1.5 py-0.5 rounded uppercase tracking-wide">
                      BQ
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm mt-0.5">
                  {race.startTime}
                </p>
              </div>
              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-[#E8A835]">
                    ${race.earlyBird}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    early bird
                  </span>
                  <span className="text-sm text-muted-foreground line-through ml-2">
                    ${race.regular}
                  </span>
                </div>
              </div>
              <ul className="space-y-1 mb-4">
                {race.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <Check size={12} className="text-[#E8A835] flex-shrink-0" />
                    {perk}
                  </li>
                ))}
              </ul>
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>
                    {race.enrolled}/{race.capacity} registered
                  </span>
                  <span>{pct}% full</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      pct > 80
                        ? "bg-destructive"
                        : pct > 60
                          ? "bg-[#E8A835]"
                          : "bg-[#2D6A4F]"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="text-center py-3 px-4 bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-lg mb-6 text-sm text-[#E8A835] font-medium">
        ⏰ Early Bird pricing ends March 1, 2025 — Save up to $20!
      </div>
      <div className="flex justify-end">
        <Button
          data-ocid="register.continue_step1_button"
          onClick={onNext}
          disabled={!selected}
          className="bg-[#E8A835] text-[#0A1628] hover:bg-[#E8A835]/90 font-bold px-8 disabled:opacity-40"
        >
          Continue to Details →
        </Button>
      </div>
    </div>
  );
}
